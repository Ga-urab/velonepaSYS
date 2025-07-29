import { useRef, useState, useEffect } from "react"

import { Mail, Phone, MapPin, Send, MessageCircle, Clock, Shield,  } from "lucide-react"
import { Box, Typography, Grid, Card, CardContent, CardHeader, Button, TextField, TextareaAutosize } from "@mui/material"
import { useScrollAnimation } from "../../hooks/useScrollAnimation"
import emailjs from "@emailjs/browser"

export function Contact() {
  const { elementRef: titleRef, isVisible: titleVisible } = useScrollAnimation()
  const { elementRef: contentRef, isVisible: contentVisible } = useScrollAnimation()
  const { elementRef: ctaRef, isVisible: ctaVisible } = useScrollAnimation()
const formRef = useRef(null);
const [sending, setSending] = useState(false)
const [statusMessage, setStatusMessage] = useState("")
useEffect(() => {
  emailjs.init("q_taGzYndCOEy_9ms");
}, []);

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "velonepa@gmail.com",
      color: "#60a5fa",
      bgColor: "rgba(59, 130, 246, 0.2)",
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+977 9708098480",
      color: "#34d399",
      bgColor: "rgba(16, 185, 129, 0.2)",
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Balaju, Kathmandu",
      color: "#a78bfa",
      bgColor: "rgba(139, 92, 246, 0.2)",
    },
  ]

  const benefits = [
    { icon: MessageCircle, text: "Expert team with 10+ days experience" },
    { icon: Clock, text: "24/7 support and maintenance" },
    { icon: Shield, text: "Adjustable and friendly policies" },
    { icon: Send, text: "Timely bonus provision and great customer support." },
  ]
const handleSubmit = (e) => {
  e.preventDefault()
  setSending(true)

  if (!formRef.current) return

  emailjs
    .sendForm(
      "service_7z5evqg",      
      "template_dyzvjcw",     // Replace with your actual template ID
      formRef.current,
      "YfEl6D0L1P_Xtm15W"       // Replace with your actual public key
    )
    .then(
      (result) => {
        setStatusMessage("Message sent successfully!")
        formRef.current?.reset()
      },
      (error) => {
        setStatusMessage("Something went wrong. Please try again.")
        console.error("EmailJS error:", error)
      }
    )
    .finally(() => setSending(false))
}

  return (
    <Box component="section" id="contact" sx={{ py: 10, bgcolor: "#0f172a", position: "relative", overflow: "hidden" }}>
      {/* Background Effects */}
      <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent, rgba(219, 39, 119, 0.05), transparent)" }} />

      <Box sx={{ maxWidth: "1200px", mx: "auto", px: { xs: 2, sm: 3, lg: 4 } }}>
        <Box ref={titleRef} sx={{ textAlign: "center", mb: 8 }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "2.5rem", md: "3.75rem" },
              mb: 2,
              background: "linear-gradient(to right, #60a5fa, #a78bfa, #f472b6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              transition: "all 1s",
              opacity: titleVisible ? 1 : 0,
              transform: titleVisible ? "translateY(0)" : "translateY(40px)",
            }}
          >
            Get In Touch
          </Typography>
          <Typography
            sx={{
              color: "#94a3b8",
              fontSize: "1.25rem",
              maxWidth: "768px",
              mx: "auto",
              transition: "all 1s",
              transitionDelay: "0.3s",
              opacity: titleVisible ? 1 : 0,
              transform: titleVisible ? "translateY(0)" : "translateY(40px)",
            }}
          >
            {`Ready to join our team or be affiliated with us? We may even have onging vacancies. Please contact us using the form below.`}
          </Typography>
        </Box>

<Grid
  container
  spacing={6}
  ref={contentRef}
  sx={{
    display: "flex",
    flexDirection: { xs: "column", lg: "row" },
    justifyContent: "space-between",
    alignItems: "flex-start",
  }}
>
            <Grid
            item
            xs={12}
            lg={6}
            sx={{
              transition: "all 1s",
              opacity: contentVisible ? 1 : 0,
              transform: contentVisible ? "translateX(0)" : "translateX(-40px)",
            }}
          >
            <Typography variant="h4" sx={{ color: "#fff", fontWeight: 700, mb: 4 }}>
              Contact Information
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 4 }}>
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <a
  key={index}
  href={
    info.title === "Email"
      ? `mailto:${info.value}`
      : info.title === "Phone"
      ? `tel:${info.value.replace(/\s+/g, "")}`
      : `https://maps.app.goo.gl/6z2gAzqifpokiZXs7`
  }
  target="_blank"
  rel="noopener noreferrer"
  style={{ textDecoration: "none" }}
>
                  <Box
                    key={index}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 2,
                      cursor: "pointer",
                      transition: "transform 0.3s, color 0.3s",
                      "&:hover": { transform: "scale(1.05)", color: "#60a5fa" },
                      transitionDelay: `${index * 100}ms`,
                    }}
                  >
                    <Box
                      sx={{
                        width: 56,
                        height: 56,
                        borderRadius: 4,
                        bgcolor: info.bgColor,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        overflow: "hidden",
                        transition: "transform 0.3s",
                        "&:hover": {
                          transform: "scale(1.1) rotate(6deg)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          inset: 0,
                          background: "linear-gradient(135deg, rgba(255,255,255,0.1), transparent)",
                          opacity: 0,
                          transition: "opacity 0.3s",
                          "&:hover": { opacity: 1 },
                        }}
                      />
                      <Icon style={{ color: info.color, width: 24, height: 24, position: "relative", zIndex: 1 }} />
                    </Box>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "white", "&:hover": { color: "#60a5fa" } }}>
                        {info.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: "#94a3b8", "&:hover": { color: "#cbd5e1" } }}>
                        {info.value}
                      </Typography>
                    </Box>
                  </Box>
                  </a>
                )
              })}
            </Box>

            <Box sx={{ mt: 8 }}>
              <Typography variant="h5" sx={{ color: "white", fontWeight: 700, mb: 3 }}>
                Why Choose Us?
              </Typography>
              <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, display: "flex", flexDirection: "column", gap: 2 }}>
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon
                  return (
                    <Box
                      component="li"
                      key={index}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        color: "#94a3b8",
                        cursor: "pointer",
                        transition: "color 0.3s, transform 0.3s",
                        "&:hover": { color: "#cbd5e1", transform: "translateX(8px)" },
                        transitionDelay: `${index * 100}ms`,
                      }}
                    >
                      <Box
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: 2,
                          background: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(168,85,247,0.2))",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          transition: "transform 0.3s",
                          "&:hover": { transform: "scale(1.1)" },
                        }}
                      >
                        <Icon style={{ color: "#60a5fa", width: 16, height: 16 }} />
                      </Box>
                      <Typography sx={{ color: "inherit", transition: "color 0.3s" }}>{benefit.text}</Typography>
                    </Box>
                  )
                })}
              </Box>
            </Box>
          </Grid>
 <Grid
    item
    xs={12}
    lg={6}
    sx={{
      display: "flex",
      justifyContent: { xs: "center", lg: "flex-end" },
    }}
  >
    <Card
      sx={{
        width: "100%",
        maxWidth: 500,
        bgcolor: "rgba(30, 41, 59, 0.5)",
        border: "1px solid #334155",
        backdropFilter: "blur(4px)",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        transform: contentVisible ? "translateX(0)" : "translateX(40px)",
        opacity: contentVisible ? 1 : 0,
        transition: "all 0.5s ease",
        "&:hover": {
          bgcolor: "rgba(30, 41, 59, 0.7)",
          transform: "scale(1.05) translateY(-8px)",
        },
      }}
    >
              <Typography variant="h5" sx={{ color: "#fff", fontWeight: 700, "&:hover": { color: "#60a5fa" }, transition: "color 0.3s",textAlign: "center", margin:4 }}>
                Send us a message
              </Typography>
                       <Box
              sx={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(135deg, rgba(59,130,246,0.05), rgba(168,85,247,0.05))",
                opacity: 0,
                transition: "opacity 0.5s",
                "&:hover": { opacity: 1 },
              }}
            />

         

            <CardContent component="form" ref={formRef} onSubmit={handleSubmit} sx={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="First Name"
                    name="first_name"
                    placeholder="John"
                    variant="outlined"
                    fullWidth
                    InputProps={{
                      sx: {
                        bgcolor: "rgba(51, 65, 85, 0.5)",
                        color: "white",
                        "& .MuiInputBase-input::placeholder": { color: "#94a3b8" },
                        "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#60a5fa" },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#3b82f6" },
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="Last Name"
                    placeholder="Doe"
                    variant="outlined"
                    name="last_name"
                    fullWidth
                    InputProps={{
                      sx: {
                        bgcolor: "rgba(51, 65, 85, 0.5)",
                        color: "white",
                        "& .MuiInputBase-input::placeholder": { color: "#94a3b8" },
                        "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#60a5fa" },
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#3b82f6" },
                      },
                    }}
                  />
                </Grid>
              </Grid>

              <TextField
                label="Email"
                type="email"
                name="user_email"
                placeholder="john@example.com"
                variant="outlined"
                fullWidth
                sx={{ mt: 2 }}
                InputProps={{
                  sx: {
                    bgcolor: "rgba(51, 65, 85, 0.5)",
                    color: "white",
                    "& .MuiInputBase-input::placeholder": { color: "#94a3b8" },
                    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#60a5fa" },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#3b82f6" },
                  },
                }}
              />

              <TextField
                label="Subject"
                placeholder="Project Inquiry"
                name="subject"
                variant="outlined"
                fullWidth
                sx={{ mt: 2 }}
                InputProps={{
                  sx: {
                    bgcolor: "rgba(51, 65, 85, 0.5)",
                    color: "white",
                    "& .MuiInputBase-input::placeholder": { color: "#94a3b8" },
                    "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#60a5fa" },
                    "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#3b82f6" },
                  },
                }}
              />

              <TextareaAutosize
                aria-label="message"
                name="message"
                minRows={5}
                placeholder="Tell us about your project..."
                style={{
                  width: "100%",
                  marginTop: 16,
                  padding: 12,
                  borderRadius: 8,
                  backgroundColor: "rgba(51, 65, 85, 0.5)",
                  color: "white",
                  borderColor: "#475569",
                  resize: "none",
                  fontFamily: "Roboto, Helvetica, Arial, sans-serif",
                  fontSize: "1rem",
                  transition: "border-color 0.3s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
                onBlur={(e) => (e.target.style.borderColor = "#475569")}
              />

           <Button
  type="submit"
  fullWidth
  variant="contained"
  disabled={sending}
  sx={{
    mt: 3,
    background: "linear-gradient(to right, #3b82f6, #8b5cf6)",
    color: "#fff",
    py: 1.5,
    borderRadius: 3,
    fontWeight: 600,
    textTransform: "none",
    transition: "all 0.3s",
    overflow: "hidden",
    "&:hover": {
      background: "linear-gradient(to right, #2563eb, #7c3aed)",
      transform: "scale(1.05)",
      boxShadow: "0 8px 20px rgba(59,130,246,0.25)",
    },
  }}
  startIcon={<Send style={{ fontSize: 20 }} />}
>
  {sending ? "Sending..." : "Send Message"}
</Button>

            </CardContent>
          </Card></Grid>
        </Grid>

        <Box ref={ctaRef} sx={{ mt: 10, textAlign: "center" }}>
          <Box
            sx={{
              borderRadius: 6,
              p: 6,
              border: "1px solid #334155",
              backdropFilter: "blur(4px)",
              transition: "all 0.5s",
              transform: ctaVisible ? "translateY(0)" : "translateY(40px)",
              opacity: ctaVisible ? 1 : 0,
              position: "relative",
              overflow: "hidden",
              background: "linear-gradient(to right, rgba(59,130,246,0.1), rgba(168,85,247,0.1))",
              "&:hover": {
                borderColor: "#475569",
                transform: "scale(1.05)",
              },
            }}
          >
            <Box sx={{ position: "absolute", inset: 0, background: "linear-gradient(to right, rgba(59,130,246,0.05), rgba(168,85,247,0.05))", opacity: 0, "&:hover": { opacity: 1 }, transition: "opacity 0.5s" }} />
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Typography variant="h4" sx={{ color: "#fff", fontWeight: 700, mb: 2, "&:hover": { transform: "scale(1.05)" }, transition: "transform 0.3s" }}>
                Ready to work with us?
              </Typography>
              <Typography sx={{ color: "#94a3b8", mb: 4, fontSize: "1.125rem", "&:hover": { color: "#cbd5e1" }, transition: "color 0.3s" }}>
                Join 200+ satisfied clients who trust us with their ride hailing journey.
              </Typography>
              <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 3, justifyContent: "center" }}>
                <a href = "https://shorturl.at/Y9PDf" target="_blank">
                <Button
                  sx={{
                    background: "linear-gradient(to right, #3b82f6, #8b5cf6)",
                    color: "#fff",
                    px: 6,
                    py: 2,
                    borderRadius: 3,
                    fontWeight: 600,
                    textTransform: "none",
                    transition: "all 0.3s",
                    overflow: "hidden",
                    "&:hover": {
                      background: "linear-gradient(to right, #2563eb, #7c3aed)",
                      transform: "scale(1.05)",
                      boxShadow: "0 8px 20px rgba(59,130,246,0.25)",
                    },
                  }}
                >
                  Work for us
                </Button>
                </a>
                <a href = 'https://forms.fleet.yango.com/forms?specification=taxi&ref_id=cfdf612784804a528318eedff914f8d3' target="_blank">
                <Button
                  variant="outlined"
                  sx={{
                    borderWidth: 2,
                    borderColor: "#475569",
                    color: "#94a3b8",
                    px: 6,
                    py: 2,
                    borderRadius: 3,
                    fontWeight: 600,
                    textTransform: "none",
                    backgroundColor: "transparent",
                    "&:hover": {
                      backgroundColor: "rgba(51, 65, 85, 0.5)",
                      borderColor: "#60a5fa",
                      color: "#60a5fa",
                      transform: "scale(1.05)",
                    },
                  }}
                >
                  Work with us
                </Button>
                </a>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
