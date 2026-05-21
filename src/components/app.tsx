import { getSystemInfo } from "zmp-sdk";
import {
  AnimationRoutes,
  App,
  Route,
  SnackbarProvider,
  ZMPRouter,
} from "zmp-ui";
import { AppProps } from "zmp-ui/app";

import LayoutB from "@/components/layout";
import HomePage from "@/pages/HomePage";
import SchedulePage from "@/pages/SchedulePage";
import MockTestPage from "@/pages/MockTestPage";
import PaymentPage from "@/pages/PaymentPage";
import DocumentPage from "@/pages/DocumentPage";
import LeaderboardPage from "@/pages/LeaderboardPage";
import ProfilePage from "@/pages/ProfilePage";

const Layout = () => {
  return (
    <App theme={getSystemInfo().zaloTheme as AppProps["theme"]}>
      <SnackbarProvider>
        <ZMPRouter>
          <LayoutB>
          <AnimationRoutes>
            <Route path="/" element={<HomePage />} />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="/mock-tests" element={<MockTestPage />} />
            <Route path="/payment" element={<PaymentPage />} />
            <Route path="/documents" element={<DocumentPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage/>}/>
            <Route path="/profile" element={<ProfilePage/>}/>
            <Route path="/chat" element={<ChatPage/>}/>
          </AnimationRoutes>
          </LayoutB>
        </ZMPRouter>
      </SnackbarProvider>
    </App>
  );
};
export default Layout;
