import { Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout.jsx";
import BeforeYouTapPage from "./pages/BeforeYouTapPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import InformationPage from "./pages/InformationPage.jsx";
import LessonDetailPage from "./pages/LessonDetailPage.jsx";
import LessonsPage from "./pages/LessonsPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import PayPage from "./pages/PayPage.jsx";
import ContactsPage from "./pages/ContactsPage.jsx";
import ScanPage from "./pages/ScanPage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import SafetyCentrePage from "./pages/SafetyCentrePage.jsx";\nimport ProgressPage from "./pages/ProgressPage.jsx";
import { useLanguage } from "./context/LanguageContext.jsx";
import "./styles.css";

function NotFoundPage() {
  const {t}=useLanguage();
  return <InformationPage title={t("pageNotFound")} description={t("notFoundText")} linkTo="/" linkLabel={t("goHome")} />;
}
export default function App() {
  return <Routes><Route element={<AppLayout />}>
    <Route index element={<HomePage />} />
    <Route path="login" element={<AuthPage mode="login" />} />
    <Route path="signup" element={<AuthPage mode="signup" />} />
    <Route path="pay" element={<PayPage />} />
    <Route path="scan" element={<ScanPage />} />
    <Route path="contacts" element={<ContactsPage />} />
    <Route path="history" element={<HistoryPage />} />\n    <Route path="progress" element={<ProgressPage />} />\n    <Route path="quiz" element={<BeforeYouTapPage practice />} />
    <Route path="before-you-tap" element={<BeforeYouTapPage />} />
    <Route path="learn" element={<LessonsPage />} />
    <Route path="learn/:lessonId" element={<LessonDetailPage />} />
    <Route path="practice" element={<BeforeYouTapPage practice />} />
    <Route path="safety" element={<SafetyCentrePage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route></Routes>;
}
