import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { parseApiError } from '../api/client.js';
import {
  convertEnquiryToProject,
  fetchEnquiries,
  fetchProjects,
  patchEnquiryStatus,
  patchProjectStatus,
  resetDemoData,
} from '../api/studio.js';
import { daysUntil } from '../utils/format.js';
import { useAuth } from './AuthContext.jsx';

const StudioContext = createContext(null);

const PREFS_KEY = 'cds.preferences';
const DEFAULT_PREFS = { showCompletedOnDashboard: false, highlightDueSoon: true };

const readPrefs = () => {
  try {
    return { ...DEFAULT_PREFS, ...JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') };
  } catch {
    return DEFAULT_PREFS;
  }
};

export function StudioProvider({ children }) {
  const { logout } = useAuth();
  const [projects, setProjects] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [loadError, setLoadError] = useState('');
  const [prefs, setPrefs] = useState(readPrefs);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const notify = useCallback((message, tone = 'success') => {
    clearTimeout(toastTimer.current);
    setToast({ message, tone, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  }, []);

  const load = useCallback(async () => {
    setStatus('loading');
    setLoadError('');
    try {
      const [projectList, enquiryList] = await Promise.all([fetchProjects(), fetchEnquiries()]);
      setProjects(projectList);
      setEnquiries(enquiryList);
      setStatus('ready');
    } catch (error) {
      const parsed = parseApiError(error);
      // An expired or invalid session sends the user back to the login page
      if (parsed.status === 401) {
        logout();
        return;
      }
      setLoadError(parsed.message);
      setStatus('error');
    }
  }, [logout]);

  useEffect(() => {
    load();
    return () => clearTimeout(toastTimer.current);
  }, [load]);

  const updatePrefs = useCallback((changes) => {
    setPrefs((prev) => {
      const next = { ...prev, ...changes };
      try {
        localStorage.setItem(PREFS_KEY, JSON.stringify(next));
      } catch {
        // Preferences still apply for this visit if storage is unavailable
      }
      return next;
    });
  }, []);

  // Optimistic update: change the UI immediately, roll back if the API refuses
  const setProjectStatus = useCallback(
    async (id, nextStatus) => {
      const previous = projects.find((p) => p.id === id);
      if (!previous || previous.status === nextStatus) return;
      setProjects((list) => list.map((p) => (p.id === id ? { ...p, status: nextStatus } : p)));
      try {
        const saved = await patchProjectStatus(id, nextStatus);
        setProjects((list) => list.map((p) => (p.id === id ? saved : p)));
        notify(`“${saved.title}” moved to ${nextStatus.replace('-', ' ')}.`);
      } catch (error) {
        setProjects((list) => list.map((p) => (p.id === id ? previous : p)));
        notify(parseApiError(error).message, 'error');
      }
    },
    [projects, notify]
  );

  const setEnquiryStatus = useCallback(
    async (id, nextStatus) => {
      const previous = enquiries.find((e) => e.id === id);
      if (!previous) return;
      setEnquiries((list) => list.map((e) => (e.id === id ? { ...e, status: nextStatus } : e)));
      try {
        const saved = await patchEnquiryStatus(id, nextStatus);
        setEnquiries((list) => list.map((e) => (e.id === id ? saved : e)));
        notify(nextStatus === 'replied' ? `Marked ${saved.name} as replied.` : `Moved ${saved.name} back to new.`);
      } catch (error) {
        setEnquiries((list) => list.map((e) => (e.id === id ? previous : e)));
        notify(parseApiError(error).message, 'error');
      }
    },
    [enquiries, notify]
  );

  const convertEnquiry = useCallback(
    async (id) => {
      try {
        const { project, enquiry } = await convertEnquiryToProject(id);
        setProjects((list) => [project, ...list]);
        setEnquiries((list) => list.map((e) => (e.id === id ? enquiry : e)));
        notify(`Created a pending project for ${enquiry.name}.`);
        return project;
      } catch (error) {
        notify(parseApiError(error).message, 'error');
        return null;
      }
    },
    [notify]
  );

  const resetData = useCallback(async () => {
    try {
      const data = await resetDemoData();
      setProjects(data.projects);
      setEnquiries(data.enquiries);
      notify('Sample studio data restored.');
    } catch (error) {
      notify(parseApiError(error).message, 'error');
    }
  }, [notify]);

  const stats = useMemo(() => {
    const count = (s) => projects.filter((p) => p.status === s).length;
    const open = projects.filter((p) => p.status !== 'completed');
    return {
      total: projects.length,
      pending: count('pending'),
      inProgress: count('in-progress'),
      completed: count('completed'),
      enquiries: enquiries.length,
      newEnquiries: enquiries.filter((e) => e.status === 'new').length,
      dueThisWeek: open.filter((p) => daysUntil(p.dueDate) <= 7).length,
      completedValue: projects.filter((p) => p.status === 'completed').reduce((sum, p) => sum + (p.budget || 0), 0),
    };
  }, [projects, enquiries]);

  const value = useMemo(
    () => ({
      projects,
      enquiries,
      status,
      loadError,
      stats,
      prefs,
      toast,
      reload: load,
      updatePrefs,
      setProjectStatus,
      setEnquiryStatus,
      convertEnquiry,
      resetData,
      dismissToast: () => setToast(null),
    }),
    [projects, enquiries, status, loadError, stats, prefs, toast, load, updatePrefs, setProjectStatus, setEnquiryStatus, convertEnquiry, resetData]
  );

  return <StudioContext.Provider value={value}>{children}</StudioContext.Provider>;
}

export const useStudio = () => {
  const context = useContext(StudioContext);
  if (!context) throw new Error('useStudio must be used inside <StudioProvider>');
  return context;
};
