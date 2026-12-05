import React from 'react';
import { Toast } from './components/Toast';
import { AppProvider, useApp } from './context/AppContext';
import { AddStudentPage } from './pages/AddStudentPage';
import { AddTeacherPage } from './pages/AddTeacherPage';
import { ClassesPage } from './pages/ClassesPage';
import { DashboardPage } from './pages/DashboardPage';
import { EditTeacherPage } from './pages/EditTeacherPage';
import { ExamTakePage } from './pages/ExamTakePage';
import { ExamsPage } from './pages/ExamsPage';
import { FeaturesPage } from './pages/FeaturesPage';
import { GradesPage } from './pages/GradesPage';
import { GuidePage } from './pages/GuidePage';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { QuestionsPage } from './pages/QuestionsPage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { StudentsPage } from './pages/StudentsPage';
import { SubjectsPage } from './pages/SubjectsPage';
import { TeachersPage } from './pages/TeachersPage';

const AppRouter: React.FC = () => {
  const { route } = useApp();

  const renderPage = () => {
    switch (route) {
      case 'landing':
        return <LandingPage />;
      case 'features':
        return <FeaturesPage />;
      case 'guide':
        return <GuidePage />;
      case 'login':
        return <LoginPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'exams':
        return <ExamsPage />;
      case 'exam-take':
        return <ExamTakePage />;
      case 'questions':
        return <QuestionsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'teachers':
        return <TeachersPage />;
      case 'add-teacher':
        return <AddTeacherPage />;
      case 'edit-teacher':
        return <EditTeacherPage />;
      case 'students':
        return <StudentsPage />;
      case 'add-student':
        return <AddStudentPage />;
      case 'classes':
        return <ClassesPage />;
      case 'grades':
        return <GradesPage />;
      case 'subjects':
        return <SubjectsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <>
      {renderPage()}
      <Toast />
    </>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
