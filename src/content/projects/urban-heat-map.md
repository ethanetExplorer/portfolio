---
title: Mapping urban heat from satellite data
date: 2025-12-04
summary: A research project measuring how much hotter dense neighbourhoods get on summer afternoons, using ten years of Landsat surface-temperature data and open land-use maps.
tags: [data, python, research]
cover: ./covers/urban-heat-map.jpg
coverAlt: Grid heat map shading from cool blue at the edges to hot copper in two central clusters.
links:
  github: https://github.com/your-username/urban-heat
  report: /reports/urban-heat-map.pdf
---

This is an **example project** showing a research-style write-up with a PDF report attached. Replace or delete it.

## Question

How much hotter are the densest parts of the city than its parks and river corridors, and has that gap grown over the last decade?

## Method

1. Downloaded 38 cloud-free Landsat 8/9 scenes from June to August, 2015 to 2025
2. Converted thermal bands to land-surface temperature
3. Joined each 30 m pixel to open land-use data and computed the average difference by land-use class

## Findings

Dense commercial areas were on average **4.6 °C hotter** than parkland on clear afternoons. The gap widened by about 0.8 °C over the decade, mostly where car parks replaced green space.

The full method, charts and limitations are in the report linked above.

## Tools

Python, pandas, rasterio, GeoPandas, and QGIS for the final maps.
