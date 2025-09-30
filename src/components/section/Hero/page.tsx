"use client";
import React from "react";
import { Typography, Box, Button } from "@mui/material";
import ArrowRightAltOutlinedIcon from "@mui/icons-material/ArrowRightAltOutlined";

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero-container">
      <Box className="hero" id="hero">
        {/* Background Video */}
        <video autoPlay loop muted playsInline>
          <source src="/Videos/Hero.mp4" type="video/mp4" />
        </video>

        {/* Hero Content */}
        <Box className="hero-content new-section plr-50">
          <Box>
            <Typography variant="h1">
              Launch Your Data Science Career in 6 Months:{" "}
              <span style={{ color: "#BB81F5" }}>
                Guaranteed Internship & Industry-Ready Skills
              </span>
            </Typography>

            <Typography variant="subtitle2" className="mt-5">
              While others are still debating AI&apos;s impact, our graduates are
              already building the future. Join the 6-month journey that turns
              curiosity into expertise.
            </Typography>

            {/* CTA Button */}
            <Box className="hero-btn-wrapper">
              <Button
                variant="contained"
                endIcon={<ArrowRightAltOutlinedIcon />}
                className="hero-btn"
                onClick={() => {
                  const element = document.getElementById("contact");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Apply Now
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </section>
  );
};

export default Hero;
