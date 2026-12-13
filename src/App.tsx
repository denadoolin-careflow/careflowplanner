import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import WorkspaceQuiz from "./pages/WorkspaceQuiz";
import ProjectDetailMockups from "./pages/ProjectDetailMockups";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { StoreProvider } from "@/lib/store";
import { CycleProvider } from "@/lib/cycle-store";
import { WorkspaceLayoutProvider } from "@/components/workspace/useWorkspaceLayout";
import "@/lib/theme-preset";
import { AppLayout } from "@/components/layout/AppLayout";
import { InlineTagPreviewLayer } from "@/components/tags/InlineTagPreviewLayer";
import { DayRefPreviewLayer } from "@/components/notes/DayRefPreviewLayer";
import { MediaLightbox } from "@/components/media/MediaLightbox";
import { IndexRedirect } from "@/components/auth/IndexRedirect";
import MonthOverview from "./pages/MonthOverview";
import PlannerRedirect from "./pages/PlannerRedirect";
import Year from "./pages/Year";
import Goals from "./pages/Goals";
import Habits from "./pages/Habits";
import TimeTracking from "./pages/TimeTracking";
import Meals from "./pages/Meals";
import MealsLibrary from "./pages/MealsLibrary";
import Pantry from "./pages/Pantry";
import HomeGroceries from "./pages/HomeGroceries";
import Caregiving from "./pages/Caregiving";
import HomeReset from "./pages/HomeReset";
import HomeHub from "./pages/HomeHub";
import Dashboard from "./pages/Dashboard";
import Journal from "./pages/Journal";
import JournalFlow from "./pages/JournalFlow";
import Ideas from "./pages/Ideas";
import Tags from "./pages/Tags";
import TagDetail from "./pages/TagDetail";
import Settings from "./pages/Settings";
import PomodoroPicker from "./pages/PomodoroPicker";
import Health from "./pages/Health";
import WellFlow from "./pages/WellFlow";
import WealthHub from "./pages/WealthHub";
import HomeAreas from "./pages/HomeAreas";
import AreaPage from "./pages/AreaPage";
import AreasManager from "./pages/AreasManager";
import NotFound from "./pages/NotFound";
import Auth from "./pages/Auth";
import Inbox from "./pages/Inbox";
import TaskDetail from "./pages/TaskDetail";
import Graph from "./pages/Graph";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Upcoming from "./pages/Upcoming";
import Anytime from "./pages/Anytime";
import Someday from "./pages/Someday";
import NotToday from "./pages/NotToday";
import Logbook from "./pages/Logbook";
import Notes from "./pages/Notes";
import NoteDetail from "./pages/NoteDetail";
import NotesTimeline from "./pages/NotesTimeline";
import NotesFiles from "./pages/NotesFiles";
import NotesVoiceMemos from "./pages/NotesVoiceMemos";
import NotesCabinet from "./pages/NotesCabinet";
import NotesMail from "./pages/NotesMail";
import LibraryPage from "./pages/Library";
import Review from "./pages/Review";
import Reset from "./pages/Reset";
import ResetDetail from "./pages/ResetDetail";
import Routines from "./pages/Routines";
import PlanTimeline from "./pages/PlanTimeline";
import PlanDay from "./pages/PlanDay";
import Planner from "./pages/Planner";
import DailyCheckIn from "./pages/DailyCheckIn";
import TaskEditorStyles from "./pages/TaskEditorStyles";
import Whiteboards from "./pages/Whiteboards";
import WhiteboardDetail from "./pages/WhiteboardDetail";
import MentalLoad from "./pages/MentalLoad";
import Onboarding from "./pages/Onboarding";
import Memories from "./pages/Memories";
import CareLoop from "./pages/CareLoop";
import CareHub from "./pages/CareHub";
import CareBedside from "./pages/CareBedside";
import CareEndOfLife from "./pages/CareEndOfLife";
import CareRhythm from "./pages/CareRhythm";
import CareExhale from "./pages/CareExhale";
import Automations from "./pages/Automations";
import Trips from "./pages/Trips";
import TripDetail from "./pages/TripDetail";
import RhythmOverview from "./pages/RhythmOverview";
import Insights from "./pages/Insights";
import Quiz from "./pages/Quiz";
import Pricing from "./pages/Pricing";
import Waitlist from "./pages/Waitlist";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Updates from "./pages/Updates";
import AdminUpdates from "./pages/AdminUpdates";
import AdminLanding from "./pages/AdminLanding";
import AdminStudio from "./pages/AdminStudio";
import Corner from "./pages/Corner";
import CornerPost from "./pages/CornerPost";
import Shop from "./pages/Shop";
import StudioLayout from "./components/studio/StudioLayout";
import StudioPhilosophy from "./pages/studio/Philosophy";
import StudioStory from "./pages/studio/Story";
import StudioCareRhythm from "./pages/studio/CareRhythmPage";
import StudioCarePetals from "./pages/studio/CarePetals";
import StudioApp from "./pages/studio/StudioApp";
import StudioMoonscape from "./pages/studio/Moonscape";
import StudioCircle from "./pages/studio/Circle";
import StudioHelp from "./pages/studio/Help";
import StudioCommunityGuidelines from "./pages/studio/CommunityGuidelines";
import Landing from "./pages/Landing";
import LandingMockups from "./pages/landing-mockups";
import AuthMockups from "./pages/AuthMockups";
import InboxMockups from "./pages/InboxMockups";
import SidebarMockups from "./pages/SidebarMockups";
import InboxRowMockups from "./pages/InboxRowMockups";
import TagHubMockups from "./pages/TagHubMockups";
import Roadmap from "./pages/Roadmap";
import GmailCallback from "./pages/GmailCallback";
import AdminRoadmap from "./pages/AdminRoadmap";
import FamilySettings from "./pages/FamilySettings";
import JoinHousehold from "./pages/JoinHousehold";
import FamilyRequests from "./pages/FamilyRequests";
import FlowLanding from "./pages/FlowLanding";
import Seasons from "./pages/Seasons";
import SeasonsCelebrations from "./pages/SeasonsCelebrations";
import SeasonsCelebrationDetail from "./pages/SeasonsCelebrationDetail";
import SeasonsHolidays from "./pages/SeasonsHolidays";
import SeasonsHolidayDetail from "./pages/SeasonsHolidayDetail";
import SeasonsTraditions from "./pages/SeasonsTraditions";
import SeasonsMemoryBook from "./pages/SeasonsMemoryBook";
import SeasonsBucketLists from "./pages/SeasonsBucketLists";
import SeasonsRemembrance from "./pages/SeasonsRemembrance";
import CosmicFlow from "./pages/CosmicFlow";
import CosmicFlowTimeline from "./pages/CosmicFlowTimeline";
import CosmicFlowEventDetail from "./pages/CosmicFlowEventDetail";
import CosmicFlowBirthChart from "./pages/CosmicFlowBirthChart";
import CosmicChapter from "./pages/CosmicChapter";
import CosmicNatal from "./pages/CosmicNatal";
import CosmicPredictive from "./pages/CosmicPredictive";
import CosmicCalendar from "./pages/CosmicCalendar";
import CosmicTarot from "./pages/CosmicTarot";
import CosmicMoon from "./pages/CosmicMoon";
import CosmicAlmanac from "./pages/CosmicAlmanac";
import CosmicSky from "./pages/CosmicSky";
import CosmicGrid from "./pages/CosmicGrid";
import CosmicHouses from "./pages/CosmicHouses";
import CosmicSearch from "./pages/CosmicSearch";
import CosmicCompare from "./pages/CosmicCompare";
import Carey from "./pages/Carey";
import { RequireAuth } from "@/components/auth/RequireAuth";
import { FloatingPomodoro } from "@/components/tasks/FloatingPomodoro";
import { PomodoroToastsBridge } from "@/components/tasks/PomodoroTimer";
import { PomodoroBoundaryFlash } from "@/components/tasks/PomodoroBoundaryFlash";
import { FullScreenFocus } from "@/components/tasks/FullScreenFocus";
import { MoonPrefetcher } from "@/components/rhythm/MoonPrefetcher";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { CyclePlanningListener } from "@/components/cycle/CyclePlanningListener";
import { ExhaleReminderHost } from "@/components/today/ExhaleReminderHost";
import { CalendarBackgroundServices } from "@/components/calendar/CalendarBackgroundServices";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <StoreProvider>
        <CycleProvider>
        <WorkspaceLayoutProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <PomodoroToastsBridge />
            <FloatingPomodoro />
            <PomodoroBoundaryFlash />
            <FullScreenFocus />
            <MoonPrefetcher />
            <CyclePlanningListener />
            <ExhaleReminderHost />
            <InlineTagPreviewLayer />
            <DayRefPreviewLayer />
            <MediaLightbox />
            <CalendarBackgroundServices />
            <Routes>
              <Route path="/auth" element={<Auth />} />
              <Route path="/join/:token" element={<JoinHousehold />} />
              <Route path="/quiz" element={<Quiz />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/waitlist" element={<Waitlist />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/updates" element={<Updates />} />
              <Route path="/roadmap" element={<Roadmap />} />
              <Route path="/gmail/callback" element={<GmailCallback />} />
              <Route path="/" element={<IndexRedirect />} />
              <Route path="/landing" element={<Landing />} />
              <Route path="/landing-mockups" element={<LandingMockups />} />
              <Route path="/inbox-mockups" element={<InboxMockups />} />
              <Route path="/sidebar-mockups" element={<SidebarMockups />} />
              <Route path="/inbox-row-mockups" element={<InboxRowMockups />} />
              <Route path="/tag-hub-mockups" element={<TagHubMockups />} />
              <Route path="/auth-mockups" element={<AuthMockups />} />
              <Route element={<StudioLayout />}>
                <Route path="/philosophy" element={<StudioPhilosophy />} />
                <Route path="/philosophy/story" element={<StudioStory />} />
                <Route path="/philosophy/care-rhythm" element={<StudioCareRhythm />} />
                <Route path="/philosophy/care-petals" element={<StudioCarePetals />} />
                <Route path="/app" element={<StudioApp />} />
                <Route path="/moonscape" element={<StudioMoonscape />} />
                <Route path="/circle" element={<StudioCircle />} />
                <Route path="/help" element={<StudioHelp />} />
                <Route path="/community-guidelines" element={<StudioCommunityGuidelines />} />
              </Route>
              <Route path="/corner" element={<Corner />} />
              <Route path="/corner/:slug" element={<CornerPost />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:slug" element={<Shop />} />
              <Route element={<RequireAuth><AppLayout /></RequireAuth>}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/inbox" element={<Inbox />} />
                <Route path="/tasks/:id" element={<TaskDetail />} />
                <Route path="/upcoming" element={<Upcoming />} />
                <Route path="/anytime" element={<Anytime />} />
                <Route path="/someday" element={<Someday />} />
                <Route path="/not-today" element={<NotToday />} />
                <Route path="/logbook" element={<Logbook />} />
                <Route path="/library" element={<LibraryPage />} />
                <Route path="/notes" element={<Notes />} />
                <Route path="/notes/timeline" element={<NotesTimeline />} />
                <Route path="/notes/files" element={<NotesFiles />} />
                <Route path="/notes/voice-memos" element={<NotesVoiceMemos />} />
                <Route path="/notes/cabinet" element={<NotesCabinet />} />
                <Route path="/notes/mail" element={<NotesMail />} />
                <Route path="/notes/:id" element={<NoteDetail />} />
                <Route path="/graph" element={<Graph />} />
                <Route path="/review" element={<Review />} />
                <Route path="/reset" element={<Reset />} />
                <Route path="/reset/:period" element={<Reset />} />
                <Route path="/reset/:period/:periodStart" element={<ResetDetail />} />
                <Route path="/whiteboards" element={<Whiteboards />} />
                <Route path="/whiteboards/:id" element={<WhiteboardDetail />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/projects/:id" element={<ProjectDetail />} />
                <Route path="/areas/:name" element={<AreaPage />} />
                <Route path="/areas" element={<AreasManager />} />
                <Route path="/today" element={<PlannerRedirect range="day" />} />
                <Route path="/rhythm" element={<RhythmOverview />} />
                <Route path="/insights" element={<Insights />} />
                <Route path="/plan" element={<PlanTimeline />} />
                <Route path="/plan/:date" element={<PlanDay />} />
                <Route path="/planner" element={<Planner />} />
                <Route path="/planner/:date" element={<Planner />} />
                <Route path="/check-in" element={<DailyCheckIn />} />
                <Route path="/task-editor-styles" element={<TaskEditorStyles />} />
                <Route path="/week" element={<PlannerRedirect range="week" />} />
                <Route path="/week/:date" element={<PlannerRedirect range="week" />} />
                <Route path="/month" element={<PlannerRedirect range="month" />} />
                <Route path="/month/:date" element={<PlannerRedirect range="month" />} />
               <Route path="/month/overview" element={<MonthOverview />} />
                <Route path="/year" element={<Year />} />
                <Route path="/goals" element={<Goals />} />
                <Route path="/workspace-quiz" element={<WorkspaceQuiz />} />
                <Route path="/projects/detail-mockups" element={<ProjectDetailMockups />} />
                <Route path="/habits" element={<Habits />} />
                <Route path="/tracking" element={<TimeTracking />} />
                <Route path="/meals" element={<Meals />} />
                <Route path="/meals/library" element={<MealsLibrary />} />
                <Route path="/pantry" element={<Pantry />} />
                <Route path="/caregiving" element={<Caregiving />} />
                <Route path="/home-reset" element={<HomeReset />} />
                <Route path="/home" element={<HomeHub />} />
                <Route path="/home/groceries" element={<HomeGroceries />} />
                <Route path="/health" element={<Health />} />
                <Route path="/wellflow" element={<WellFlow />} />
                <Route path="/wellflow/:tab" element={<WellFlow />} />
                <Route path="/wealth" element={<WealthHub />} />
                <Route path="/mental-load" element={<MentalLoad />} />
                <Route path="/care" element={<CareHub />} />
                <Route path="/care/bedside" element={<CareBedside />} />
                <Route path="/care/end-of-life" element={<CareEndOfLife />} />
                <Route path="/care/rhythm" element={<CareRhythm />} />
                <Route path="/care/exhale" element={<CareExhale />} />
                <Route path="/care-loop" element={<CareLoop />} />
                <Route path="/onboarding" element={<Onboarding />} />
                <Route path="/home-areas" element={<HomeAreas />} />
                <Route path="/journal" element={<Journal />} />
                <Route path="/journal-flow" element={<JournalFlow />} />
                <Route path="/routines" element={<Routines />} />
                <Route path="/ideas" element={<Ideas />} />
               <Route path="/tags" element={<Tags />} />
               <Route path="/tags/:name" element={<TagDetail />} />
                <Route path="/calendar" element={<PlannerRedirect range="month" />} />
                <Route path="/focus" element={<PomodoroPicker />} />
                <Route path="/memories" element={<Memories />} />
                <Route path="/settings" element={<Settings />} />
                <Route path="/automations" element={<Automations />} />
                <Route path="/admin/updates" element={<AdminUpdates />} />
                <Route path="/admin/landing" element={<AdminLanding />} />
                <Route path="/admin/corner" element={<AdminStudio />} />
                <Route path="/admin/club" element={<AdminStudio />} />
                <Route path="/admin/shop" element={<AdminStudio />} />
                <Route path="/admin/guide" element={<AdminStudio />} />
                <Route path="/admin/roadmap" element={<AdminRoadmap />} />
                <Route path="/trips" element={<Trips />} />
                <Route path="/trips/:id" element={<TripDetail />} />
                <Route path="/family" element={<FamilySettings />} />
                <Route path="/family/requests" element={<FamilyRequests />} />
                <Route path="/flow/:id" element={<FlowLanding />} />
                <Route path="/seasons" element={<Seasons />} />
                <Route path="/seasons/celebrations" element={<SeasonsCelebrations />} />
                <Route path="/seasons/celebrations/:id" element={<SeasonsCelebrationDetail />} />
                <Route path="/seasons/holidays" element={<SeasonsHolidays />} />
                <Route path="/seasons/holidays/:id" element={<SeasonsHolidayDetail />} />
                <Route path="/seasons/traditions" element={<SeasonsTraditions />} />
                <Route path="/seasons/memory-book" element={<SeasonsMemoryBook />} />
                <Route path="/seasons/bucket-lists" element={<SeasonsBucketLists />} />
                <Route path="/seasons/remembrance" element={<SeasonsRemembrance />} />
                <Route path="/cosmic-flow" element={<CosmicFlow />} />
                <Route path="/cosmic-flow/timeline" element={<CosmicFlowTimeline />} />
                <Route path="/cosmic-flow/event/:id" element={<CosmicFlowEventDetail />} />
                <Route path="/cosmic-flow/birth-chart" element={<CosmicFlowBirthChart />} />
                <Route path="/cosmic-flow/chapter" element={<CosmicChapter />} />
                <Route path="/cosmic-flow/natal" element={<CosmicNatal />} />
                <Route path="/cosmic-flow/predictive" element={<CosmicPredictive />} />
                <Route path="/cosmic-flow/calendar" element={<CosmicCalendar />} />
                <Route path="/cosmic-flow/tarot" element={<CosmicTarot />} />
                <Route path="/cosmic-flow/moon" element={<CosmicMoon />} />
                <Route path="/cosmic-flow/almanac" element={<CosmicAlmanac />} />
                <Route path="/cosmic-flow/sky" element={<CosmicSky />} />
                <Route path="/cosmic-flow/grid" element={<CosmicGrid />} />
                <Route path="/cosmic-flow/houses" element={<CosmicHouses />} />
                <Route path="/cosmic-flow/search" element={<CosmicSearch />} />
                <Route path="/cosmic-flow/compare" element={<CosmicCompare />} />
                <Route path="/carey" element={<Carey />} />
                <Route path="/carey/:threadId" element={<Carey />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
        </WorkspaceLayoutProvider>
        </CycleProvider>
      </StoreProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
