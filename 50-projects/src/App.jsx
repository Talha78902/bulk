import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'

import { QuizPage, MemoryGamePage, RpsPage, TicTacToePage, SnakePage } from './projects/games.jsx'
import { DigitalClockPage, StopwatchPage, PomodoroPage, CountdownPage, CounterPage } from './projects/basics.jsx'
import { CalculatorPage, AgeCalculatorPage, BmiCalculatorPage, TipCalculatorPage, TemperaturePage, CharacterCounterPage } from './projects/calc.jsx'
import {
  QuotePage, PasswordGeneratorPage, ColorPickerPage, BgChangerPage, WeatherPage,
  CurrencyPage, MovieSearchPage, RecipeFinderPage, GithubFinderPage, TypingTestPage,
} from './projects/utility.jsx'
import { TodoPage, NotesPage, ExpenseTrackerPage, ShoppingCartPage, ProductFilterPage } from './projects/data.jsx'
import {
  PortfolioPage, NavbarPage, LoginSignupPage, ContactFormPage, ImageGalleryPage,
  ImageSliderPage, MultiStepFormPage, ProductPage,
} from './projects/ui.jsx'
import {
  KanbanPage, ChatUiPage, ChatbotPage, DashboardPage, CodeEditorPage, MarkdownEditorPage,
  JobSearchPage, SocialDashboardPage, FinanceDashboardPage, MusicPlayerPage, EcommercePage,
} from './projects/advanced.jsx'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/digital-clock" element={<DigitalClockPage />} />
        <Route path="/calculator" element={<CalculatorPage />} />
        <Route path="/todo" element={<TodoPage />} />
        <Route path="/quote" element={<QuotePage />} />
        <Route path="/counter" element={<CounterPage />} />
        <Route path="/color-picker" element={<ColorPickerPage />} />
        <Route path="/bg-changer" element={<BgChangerPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/temperature" element={<TemperaturePage />} />
        <Route path="/age-calculator" element={<AgeCalculatorPage />} />
        <Route path="/bmi" element={<BmiCalculatorPage />} />
        <Route path="/tip-calculator" element={<TipCalculatorPage />} />
        <Route path="/character-counter" element={<CharacterCounterPage />} />
        <Route path="/password-generator" element={<PasswordGeneratorPage />} />
        <Route path="/image-gallery" element={<ImageGalleryPage />} />
        <Route path="/navbar" element={<NavbarPage />} />
        <Route path="/login" element={<LoginSignupPage />} />
        <Route path="/contact-form" element={<ContactFormPage />} />
        <Route path="/countdown" element={<CountdownPage />} />
        <Route path="/weather" element={<WeatherPage />} />
        <Route path="/expense-tracker" element={<ExpenseTrackerPage />} />
        <Route path="/notes" element={<NotesPage />} />
        <Route path="/music-player" element={<MusicPlayerPage />} />
        <Route path="/stopwatch" element={<StopwatchPage />} />
        <Route path="/pomodoro" element={<PomodoroPage />} />
        <Route path="/memory" element={<MemoryGamePage />} />
        <Route path="/rps" element={<RpsPage />} />
        <Route path="/tic-tac-toe" element={<TicTacToePage />} />
        <Route path="/snake" element={<SnakePage />} />
        <Route path="/typing-test" element={<TypingTestPage />} />
        <Route path="/currency" element={<CurrencyPage />} />
        <Route path="/movie-search" element={<MovieSearchPage />} />
        <Route path="/recipe-finder" element={<RecipeFinderPage />} />
        <Route path="/github-finder" element={<GithubFinderPage />} />
        <Route path="/product-filter" element={<ProductFilterPage />} />
        <Route path="/shopping-cart" element={<ShoppingCartPage />} />
        <Route path="/product-page" element={<ProductPage />} />
        <Route path="/image-slider" element={<ImageSliderPage />} />
        <Route path="/kanban" element={<KanbanPage />} />
        <Route path="/chat-ui" element={<ChatUiPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/code-editor" element={<CodeEditorPage />} />
        <Route path="/markdown-editor" element={<MarkdownEditorPage />} />
        <Route path="/multi-step-form" element={<MultiStepFormPage />} />
        <Route path="/job-search" element={<JobSearchPage />} />
        <Route path="/social-dashboard" element={<SocialDashboardPage />} />
        <Route path="/finance-dashboard" element={<FinanceDashboardPage />} />
        <Route path="/chatbot" element={<ChatbotPage />} />
        <Route path="/ecommerce" element={<EcommercePage />} />
        <Route path="*" element={<Home />} />
      </Route>
    </Routes>
  )
}

export default App