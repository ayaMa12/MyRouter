import { createTheme, ThemeProvider } from "@mui/material/styles";
import "./App.css";
import Banqu from "./components/Banqu";
import Post from "./components/post";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Button from "@mui/material/Button";
import PostDetails from "./components/postDetails";
import ErrorPage from "./components/eroor";
import Weather from "./component/weather";
// language
import { useTranslation } from "react-i18next";

const Theme = createTheme({
  typography: {
    allVariants: {
      fontFamily: "Cairo",
    },
  },
});

console.log("mounting App");
function App() {
  const { t, i18n } = useTranslation();
  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === "en" ? "ar" : "en");
  };
  let posts = [
    { id: 1, title: t("post1"), discription: t("Here discription post1") },
    { id: 2, title: t("post2"), discription: t("Here discription post2") },
    { id: 3, title: t("post3"), discription: t("Here discription post3") },
  ];
  return (
    <div
      className="App"
      style={{ direction: i18n.language === "en" ? "ltr" : "rtl" }}
    >
      <header className="App-header">
        <ThemeProvider theme={Theme}>
          <nav style={{ display: "flex", gap: "10px" }}>
            <Link to={"MyRouter"}>
              <Button variant="contained" color="success">
                {t("Home")}
              </Button>
            </Link>
            <Link to={"/ayaMa12/MyRouter/Post"}>
              <Button variant="contained" color="warning">
                {t("Posts")}
              </Button>
            </Link>
            <Link to="/ayaMa12/MyRouter/Banqu">
              <Button variant="contained" color="success">
                {t("Banqu")}
              </Button>
            </Link>
            <Link to="/ayaMa12/MyRouter/weather">
              <Button variant="contained" color="info">
                {t("Weather")}
              </Button>
            </Link>
          </nav>

          <Routes>

  {/* redirect أول ما الموقع يفتح */}
  <Route path="/" element={<Navigate to="/MyRouter" />} />

  <Route
    path="MyRouter"
    element={<h1>{t("Hello In My Page")}</h1>}
  />

  <Route path="/ayaMa12/MyRouter/Post">
    <Route index element={<Post posts={posts} t={t} />} />
    <Route
      path="/ayaMa12/MyRouter/Post/:id"
      element={<PostDetails posts={posts} />}
    />
  </Route>

  <Route
    path="/ayaMa12/MyRouter/Banqu"
    element={<Banqu t={t} i18n={i18n} />}
  />

  <Route
    path="/ayaMa12/MyRouter/weather"
    element={<Weather t={t} i18n={i18n} />}
  />

  <Route
    path="*"
    element={<ErrorPage title="هذه الصفحة غير وجودة" />}
  />
</Routes>
        </ThemeProvider>
      </header>
      <Button onClick={() => toggleLang()} variant="outlined">
        {t("language")}
      </Button>
    </div>
  );
}

export default App;
