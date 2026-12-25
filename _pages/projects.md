---
layout: archive
title: "Projects"
permalink: /projects/
author_profile: true
---

{% include base_path %}

<div style="text-align: right; margin-bottom: 1em;">
  <a href="/ko/projects/" style="padding: 0.5em 1em; background-color: #f0f0f0; border-radius: 5px; text-decoration: none; color: #333;">🇰🇷 한국어</a>
</div>

## MANTA Robotics · Construction Robotics Startup

<div style="padding: 18px 20px; border: 1px solid #c6c8c2; border-left: 4px solid #2457c9; background: #ecece8; margin-bottom: 20px; color: #1c2a3a;">
  <p style="margin: 0 0 12px;">A Yonsei lab startup building a mobile robot that automates interior masonry in apartment construction. It reads chalk lines on the slab to place blocks within 2 mm, using policies learned from human demonstration.</p>
  <a href="/robotics/en/" style="display: inline-block; padding: 9px 18px; background: #1c2a3a; color: #dcddd8; text-decoration: none; border-radius: 2px;">Visit MANTA Robotics</a>
</div>

## Masonry Dojo · LLM-Controlled Precision Bricklaying

<div style="display: flex; flex-wrap: wrap; gap: 20px; padding: 18px 20px; border: 1px solid #c6c8c2; border-left: 4px solid #2457c9; background: #ecece8; margin-bottom: 20px; color: #1c2a3a;">
  <a href="/masonry-dojo/" style="flex: 0 1 260px;"><img src="/masonry-dojo/assets/card.jpg" alt="Robot arm placing three bricks in a row" style="width: 100%; display: block;"></a>
  <div style="flex: 1 1 280px;">
    <p style="margin: 0 0 12px;">Claude Opus 5.6 controlled a simulated robot arm and laid bricks along chalk lines without masonry demonstrations. It placed all three bricks within 5 mm in 99 of 100 scenes.</p>
    <a href="/masonry-dojo/" style="display: inline-block; padding: 9px 18px; background: #1c2a3a; color: #dcddd8; text-decoration: none; border-radius: 2px;">View project page</a>
  </div>
</div>

## Autonomous Evolutionary AI-Based Smart Sensing Platform for Levee Failures (MANTA)

<div style="padding: 20px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 12px; margin-bottom: 20px; color: white;">
  <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 15px;">
    <span style="background-color: #4ade80; width: 12px; height: 12px; border-radius: 50%; animation: pulse 2s infinite;"></span>
    <strong style="font-size: 1.1em;">Live System Running</strong>
  </div>
  <p style="margin-bottom: 15px;">The MANTA flood prediction system is currently operational, providing <strong>real-time water level predictions nationwide in South Korea</strong> every day.</p>
  <a href="https://sil.manta-pado.store/" target="_blank" style="display: inline-block; padding: 12px 24px; background-color: white; color: #667eea; text-decoration: none; border-radius: 8px; font-weight: bold;">
    View Live System
  </a>
</div>

<style>
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>

An AI-based system development project for early detection and prediction of levee failures. This project focuses on creating accurate water level forecasting models that can operate effectively even in locations with limited historical data.

### Live System Features
- **Real-time Monitoring**: Interactive map displaying water level predictions across multiple monitoring stations nationwide
- **Alert System**: Color-coded warning levels - Safe (< 1m change) and Warning (>= 1m change)
- **Analytics Dashboard**: Detailed forecasting data and trend analysis for each monitoring point
- **Daily Predictions**: Continuous 24/7 operation with regular model updates

### Technical Achievements
- **MANTA Model Development**: Designed and implemented the MANTA (Multivariate Attention Network) model for short-term water level forecasting
- **Heterogeneous Data Handling**: Developed techniques to address non-uniform data distribution across different river monitoring stations
- **Performance**: Achieved prediction accuracy of less than 5cm error for 1-hour ahead forecasts during rainfall events
- **Early Warning System Integration**: Integrated forecasting models with alert systems for proactive flood management

## Construction Domain-Optimized LLM with RAG System (Construct-RAG)

A project to develop a Retrieval-Augmented Generation (RAG) system specialized for the construction industry. I built a system capable of answering construction-specific technical queries with high accuracy.

- **Dataset Creation and Preprocessing**: Generated comprehensive training datasets utilizing construction specifications and technical documents
- **Embedding Model Fine-tuning**: Modified loss functions and optimized learning methods to better capture technical relationships in construction documents
- **Performance Benchmarking**: Achieved performance exceeding OpenAI's commercial text-embedding-3-large model
- **System Integration**: Integrated the fine-tuned embedding model into a complete RAG system with vector database storage

## Eugene Concrete Slump Prediction Framework Development

![Concrete Slump Prediction System](/images/Slump_Prediction.png)

A framework development project for automatically monitoring and predicting the quality of concrete produced in factories. Concrete slump value is a critical indicator of workability and quality, and I built a system to analyze this in real-time.

- **Optical Flow-Based Data Acquisition System**: Developed a program that automatically saves footage only when concrete enters the camera frame in a factory environment
- **User-Friendly Interface**: Created a GUI application using PyQt and Docker that can be easily used by non-experts
- **Deep Learning Model Implementation**: Trained and optimized CNN models for visual recognition of concrete properties
- **Real Environment Deployment**: Successfully deployed the system in operational concrete batching plants

## Robot-Based Automated Vane Testing System for Material Rheology

A research project utilizing ABB robot technology to automate vane testing for precise rheological measurements of construction materials. The system combines computer vision and robotics to identify testing points and execute controlled rotational movements.

- **Computer Vision Integration**: Implemented end-effector camera and depth sensor systems to detect materials and testing points autonomously
- **Robot Programming**: Developed code for the ABB robot to perform precise, consistent rotational movements required for vane testing
- **Rheological Measurement**: Created a system that maintains constant rotation speed for accurate determination of material properties
- **Automation Workflow**: Designed the end-to-end process from material detection to data collection and analysis

