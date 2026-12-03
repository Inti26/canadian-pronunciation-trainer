{\rtf1\ansi\ansicpg1252\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\froman\fcharset0 Times-Roman;}
{\colortbl;\red255\green255\blue255;\red0\green0\blue0;}
{\*\expandedcolortbl;;\cssrgb\c0\c0\c0;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\deftab720
\pard\pardeftab720\partightenfactor0

\f0\fs28 \cf0 \expnd0\expndtw0\kerning0
\outl0\strokewidth0 \strokec2 const CACHE_NAME="canadian-pronunciation-v1";\
\
self.addEventListener("install",event=>\{\
\
    event.waitUntil(\
\
        caches.open(CACHE_NAME)\
        .then(cache=>\
\
            cache.addAll([\
                "./",\
                "./index.html",\
                "./manifest.json"\
            ])\
        )\
    );\
\});\
\
self.addEventListener("fetch",event=>\{\
\
    event.respondWith(\
\
        caches.match(event.request)\
        .then(response=>\
\
            response ||\
            fetch(event.request)\
        )\
    );\
\});}