// pages/_app.js
import React from "react"
import Head from "next/head"
import { ThemeProvider, CssBaseline } from "@mui/material"
import theme from "../styles/theme" // make sure this path is correct
import { AuthProvider } from "../hooks/useContext"
import TopProgressBar from "../components/ui/progressBar"
function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider>
            <TopProgressBar />

    <ThemeProvider theme={theme}>
      <Head>
        <title></title>
        <meta name="description" content="We are official partners of Yango, providing support and marketing facilities." />
        <meta name="keywords" content="velonepa, yango, bimal aryal, gaurab aryal, velonepa services, velonepa yango" />
        <meta name="author" content="VeloNepa" />
        {/* Open Graph tags */}
        <meta property="og:title" content="VeloNepa - Driving Trust, Fueling Growth" />
        <meta property="og:description" content="We are official partners of Yango, providing support and marketing facilities." />
        <meta property="og:type" content="website" />
        {/* Google Fonts Inter */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter&display=swap"
          rel="stylesheet"
        />
      </Head>
      {/* Apply MUI baseline resets + font family */}
      <CssBaseline />
      <div style={{ fontFamily: "'Inter', sans-serif" }}>
        <Component {...pageProps} />
      </div>
    </ThemeProvider>
    </AuthProvider>
  )
}

export default MyApp
