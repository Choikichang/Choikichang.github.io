---
layout: archive
title: "프로젝트"
permalink: /ko/projects/
author_profile: true
lang: ko
---

{% include base_path %}

<div style="text-align: right; margin-bottom: 1em;">
  <a href="/projects/" style="padding: 0.5em 1em; background-color: #f0f0f0; border-radius: 5px; text-decoration: none; color: #333;">🇺🇸 English</a>
</div>

## 진행 중

{% include cards.html items=site.data.projects.current %}

## 다른 프로젝트

{% include cards.html items=site.data.projects.other %}
