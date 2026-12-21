import { Route, Routes } from "react-router";
import AppLayout from "./components/AppLayout.jsx";
import BeforeYouTapPage from "./pages/BeforeYouTapPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import InformationPage from "./pages/InformationPage.jsx";
import LessonDetailPage from "./pages/LessonDetailPage.jsx";
import LessonsPage from "./pages/LessonsPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import PayPage from "./pages/PayPage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import "./styles.css";

const pages = [
  { path: "practice", title: "Scam Awareness Practice", description: "Get ready to spot common warning signs. Interactive practice is coming soon." },
  { path: "safety", title: "Safety Centre", description: "If something feels wrong, stop and do not share your OTP, UPI PIN, password, or card details. Contact your bank through its official app or the number printed on your card." },
];

function NotFoundPage() {
  return <InformationPage title="Page not found" description="We couldn’t find that page. Head back home to explore PaySaathi." linkTo="/" linkLabel="Go to Home" />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<AuthPage mode="login" />} />
        <Route path="signup" element={<AuthPage mode="signup" />} />
        <Route path="pay" element={<PayPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="before-you-tap" element={<BeforeYouTapPage />} />
        <Route path="learn" element={<LessonsPage />} />
        <Route path="learn/:lessonId" element={<LessonDetailPage />} />
        {pages.map((page) => <Route key={page.path} path={page.path} element={<InformationPage title={page.title} description={page.description} />} />)}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
