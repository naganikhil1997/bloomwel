/* eslint-disable */
import { lazy } from 'react';
// import { USER_ROLE } from 'constants.js';
import { DEFAULT_PATHS } from 'config.js';

const dashboards = {
  elearning: lazy(() => import('views/dashboards/ElearningDashboard')),
  school: lazy(() => import('views/dashboards/SchoolDashboard')),
};
const courses = {
  explore: lazy(() => import('views/courses/CoursesExplore')),
  list: lazy(() => import('views/courses/CoursesList')),
  detail: lazy(() => import('views/courses/CoursesDetail')),
};
const quiz = {
  list: lazy(() => import('views/quiz/QuizList')),
  detail: lazy(() => import('views/quiz/QuizDetail')),
  result: lazy(() => import('views/quiz/QuizResult')),
};
const paths = {
  list: lazy(() => import('views/paths/PathsList')),
  detail: lazy(() => import('views/paths/PathsDetail')),
};


const misc = {
  syllabus: lazy(() => import('views/misc/Syllabus')),
};
const news = {
  list: lazy(() => import('views/news/NewsList')),
  detail: lazy(() => import('views/news/NewsDetail')),
};

const appRoot = DEFAULT_PATHS.APP.endsWith('/') ? DEFAULT_PATHS.APP.slice(1, DEFAULT_PATHS.APP.length) : DEFAULT_PATHS.APP;

const routesAndMenuItems = {
  mainMenuItems: [
    {
      path: DEFAULT_PATHS.APP,
      exact: true,
      redirect: true,
      to: `${appRoot}/login`,
    },
    {
      path: `${appRoot}/dashboards`,
      icon: 'home-garage',
      label: 'Home',
      exact: true,
      redirect: true,
      to: `${appRoot}/dashboards/elearning`,
      subs: [
        { path: '/elearning', label: 'User Profile', component: dashboards.elearning },
        { path: '/school', label: 'Concerns & more', component: dashboards.school },
      ],
    },
    {
      path: `${appRoot}/courses`,
      label: 'Doctors',
      icon: 'online-class',
      exact: true,
      redirect: true,
      to: `${appRoot}/courses/explore`,
      subs: [
        { path: '/explore', label: 'View all doctors', component: courses.explore },
        { path: '/list', label: 'menu.list', component: courses.list },
        { path: '/detail/:id', label: 'Doctor details ', component: courses.detail },
      ],
    },
    {
      path: `${appRoot}/quiz`,
      label: 'Treatment details',
      icon: 'quiz',
      exact: true,
      redirect: true,
      to: `${appRoot}/quiz/list`,
      subs: [
        { path: '/list', label: 'Medical history', component: quiz.list },
        { path: '/detail', label: 'Prescription', component: quiz.detail },
        { path: '/result', label: 'Lab reports', component: quiz.result },
      ],
    },
    {
      path: `${appRoot}/paths`,
      label: 'Blog section',
      icon: 'destination',
      exact: true,
      redirect: true,
      to: `${appRoot}/paths/list`,
      subs: [
        { path: '/list', label: 'List of blogs', component: paths.list },
        { path: '/detail', label: 'Blog detail', component: paths.detail },
      ],
    },

    {
      path: `${appRoot}/misc`,
      label: 'About Us',
      icon: 'layout-5',
      exact: true,
      redirect: true,
      to: `${appRoot}/misc/player`,
      subs: [
        { path: '/syllabus', label: 'menu.syllabus', component: misc.syllabus },
      ],
    },
    {
      path: `${appRoot}/news`,
      label: 'News section',
      icon: 'destination',
      exact: true,
      redirect: true,
      to: `${appRoot}/news/list`,
      subs: [
        { path: '/list', label: 'List of News', component: news.list },
        { path: '/detail', label: 'News detail', component: news.detail },
      ],
    },
  ],
  sidebarItems: [],
};
export default routesAndMenuItems;
