import { LAYOUT, MENU_BEHAVIOUR, NAV_COLOR, MENU_PLACEMENT, RADIUS, THEME_COLOR, USER_ROLE } from 'constants.js';

export const IS_DEMO = true;
export const IS_AUTH_GUARD_ACTIVE = true;
export const SERVICE_URL = '/app';
export const USE_MULTI_LANGUAGE = true;

// For detailed information: https://github.com/nfl/react-helmet#reference-guide
export const REACT_HELMET_PROPS = {
  defaultTitle: 'Acorn Admin Template',
  titleTemplate: '%s | Acorn Admin Template',
};

export const DEFAULT_PATHS = {
  APP: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  USER_WELCOME: '/dashboards/default',
  NOTFOUND: '/page-not-found',
  UNAUTHORIZED: '/unauthorized',
  INVALID_ACCESS: '/invalid-access',
};

export const DEFAULT_SETTINGS = {
  MENU_PLACEMENT: MENU_PLACEMENT.Vertical,
  MENU_BEHAVIOUR: MENU_BEHAVIOUR.Unpinned,
  LAYOUT: LAYOUT.Boxed,
  RADIUS: RADIUS.Rounded,
  COLOR: THEME_COLOR.LightPurple,
  NAV_COLOR: NAV_COLOR.Default,
  USE_SIDEBAR: false,
};

// Retrieve the user details from local storage if available
const storedUser = JSON.parse(localStorage.getItem('user'));

export const DEFAULT_USER = {
  id: storedUser?.Sno || 1,
  name: storedUser?.Patient_Name || 'Lisa Jackson',
  thumb: storedUser?.ProfilePic || '/img/profile/profile-9.webp',
  role: USER_ROLE.Admin, // Assuming a fixed role, update if dynamic
  email: storedUser?.Email || 'lisajackson@gmail.com',
  mobile: storedUser?.Mobile || '',
  patientId: storedUser?.PatientId || '',
  status: storedUser?.Status || 1,
  createdDate: storedUser?.CreatedDate || '',
  result: storedUser?.Result || '',
  message: storedUser?.Message || '',
};

export const REDUX_PERSIST_KEY = 'elearning-portal';
