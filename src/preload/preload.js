'use strict';
const { contextBridge, ipcRenderer } = require('electron');

const METHODS = [
  'getSnapshot', 'createSetupCode', 'completeSetup', 'startSample', 'resetSample', 'verifyUnlockCode', 'cancelEarlyExit', 'unlockTeacher', 'lockTeacher',
  'updatePreferences', 'applyRestrictions', 'addBlockedSite', 'saveAssignment', 'deleteAssignment', 'setStepDone', 'setLearnDone', 'setSelfTaskDone', 'saveWeeklyCheck',
  'addCard', 'updateCard', 'deleteCard', 'reviewCard', 'resolveMistake', 'setCardConfusing', 'resolveReteach', 'submitWork', 'markSubmission', 'addHelpRequest', 'resolveHelp',
  'startSession', 'finishSession', 'openAllowedApp', 'recordBlockedSite', 'clearWarning', 'exportPack', 'importPack', 'saveResource', 'openExternal', 'saveSubmissionFile',
  'startLesson', 'submitLessonAnswer', 'advanceLesson', 'finishLesson', 'saveLesson', 'deleteLesson', 'importLessonFile',
  'startMockPaper', 'submitMockAnswer', 'advanceMock', 'finishMockPaper'
];
const api = {};
METHODS.forEach((method) => {
  api[method] = async (...args) => {
    const res = await ipcRenderer.invoke('ontask:call', method, args);
    if (!res || !res.ok) throw new Error((res && res.error) || 'Something went wrong.');
    return res.value;
  };
});
api.copyText = async (text) => {
  const res = await ipcRenderer.invoke('ontask:copyText', String(text == null ? '' : text));
  if (!res || !res.ok) throw new Error((res && res.error) || 'Could not copy the message.');
  return res.value;
};
api.onState = (cb) => {
  const listener = (_event, snapshot) => { try { cb(snapshot); } catch (e) { console.error(e); } };
  ipcRenderer.on('ontask:state', listener);
  return () => ipcRenderer.removeListener('ontask:state', listener);
};
api.onTick = (cb) => {
  const listener = (_event, payload) => { try { cb(payload); } catch (e) { console.error(e); } };
  ipcRenderer.on('ontask:tick', listener);
  return () => ipcRenderer.removeListener('ontask:tick', listener);
};

if (process.argv.includes('--ontask-test')) {
  const testMethods = ['advance', 'setFront', 'getFront', 'adapterLog', 'exportPackTo', 'importPackFrom', 'importLessonFrom', 'setTeacherUnlocked', 'getDerived', 'readClipboard'];
  api.test = {};
  testMethods.forEach((method) => {
    api.test[method] = async (...args) => {
      const res = await ipcRenderer.invoke('ontask:test', method, args);
      if (!res || !res.ok) throw new Error((res && res.error) || 'Test call failed.');
      return res.value;
    };
  });
}
contextBridge.exposeInMainWorld('ontask', api);
