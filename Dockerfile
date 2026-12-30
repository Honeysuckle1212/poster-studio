ARG BASE_IMAGE=python:3.12.7-slim-bookworm
FROM ${BASE_IMAGE}

# 国内构建可传参加速：
#   --build-arg BASE_IMAGE=docker.m.daocloud.io/library/python:3.12.7-slim-bookworm
#   --build-arg DEBIAN_MIRROR=mirrors.aliyun.com
#   --build-arg PIP_INDEX_URL=https://mirrors.aliyun.com/pypi/simple/
ARG DEBIAN_MIRROR=deb.debian.org
ARG PIP_INDEX_URL=https://pypi.org/simple

ENV PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    POSTER_HOST=0.0.0.0 \
    POSTER_PORT=8787 \
    POSTER_BROWSER=/usr/bin/chromium \
    POSTER_MAX_CONCURRENT=2

# Chromium（无头渲染）+ Noto CJK 中文字体（模板字体回退链包含 Noto Sans CJK SC）
RUN sed -i "s|deb.debian.org|${DEBIAN_MIRROR}|g" /etc/apt/sources.list.d/debian.sources \
    && apt-get update \
    && apt-get install -y --no-install-recommends \
        chromium \
        fonts-noto-cjk \
        fontconfig \
        ca-certificates \
    && fc-cache -f \
    && rm -rf /var/lib/apt/lists/*

RUN pip install --no-cache-dir -i "${PIP_INDEX_URL}" pillow==10.4.0

WORKDIR /app

COPY 通知海报工坊.html ./
COPY css ./css
COPY js ./js
COPY render/render.py render/server.py render/template.html ./render/

RUN mkdir -p /app/render/_out

EXPOSE 8787

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
    CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8787/health', timeout=3)" || exit 1

CMD ["python", "render/server.py"]
