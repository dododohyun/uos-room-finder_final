# 🏢 UOS 3D Realty (가우시안 스플래팅 기반 부동산 3D 탐색 플랫폼)

> **2025B 공간정보 융합 프로젝트**
> Luma AI와 메타포트(Matterport) 기술을 활용한 실감형 부동산 매물 탐색 및 3D 인테리어 시뮬레이션 서비스

![Project Status](https://img.shields.io/badge/Status-Prototype-blue) ![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react) ![KakaoMap](https://img.shields.io/badge/KakaoMap-API-ffcd00)

## 📖 프로젝트 개요

**UOS 3D Realty**는 기존의 2D 사진 위주의 부동산 플랫폼이 가진 한계를 극복하기 위해 개발되었습니다.
**가우시안 스플래팅(Gaussian Splatting)** 기술을 활용하여 스마트폰으로 촬영한 매물을 고품질 3D로 복원하고, 웹에서 별도의 플러그인 없이 매물을 입체적으로 탐색할 수 있습니다.

또한, 구축된 3D 도면 데이터를 기반으로 가구 배치를 시뮬레이션하거나 거리를 측정하는 등 **공간 정보(Spatial Information)의 활용성**을 극대화했습니다.

---

## ✨ 주요 기능 (Key Features)

### 1. 🗺️ 3D 매물 지도 대시보드
- **카테고리별 필터링:** 원룸, 투룸, 오피스텔, 아파트 등 주거 형태별로 필터링하여 지도에 표시합니다.
- **시각적 구분:** 매물 종류에 따라 색상(파랑, 초록, 보라, 주황)을 구분하여 직관성을 높였습니다.
- **최적화된 렌더링:** 지도 이동 및 필터 조작 시 깜빡임 없는 부드러운 UX를 제공합니다.

### 2. 🏠 몰입형 3D 뷰어 (Immersive View)
- **Luma AI / Matterport 연동:** 매물 클릭 시 전체 화면으로 전환되어 현장에 있는 듯한 몰입감을 제공합니다.
- **실시간 소통:** 3D 뷰어 내에서 익명 댓글 기능을 통해 매물에 대한 질의응답이 가능합니다.
- **공간 데이터 분석:** 도면 다운로드, 거리 측정 모드 등 공간 분석 데이터를 제공합니다.

### 3. 🛋️ 3D 인테리어 시뮬레이션
- **가상 배치:** 실제 도면 데이터를 기반으로 가구(침대, 소파 등)를 배치해보는 시뮬레이션 기능을 제공합니다.
- **편집 및 저장:** 배치한 인테리어 내역을 저장하고 관리할 수 있습니다.

### 4. 👤 사용자 개인화 (My Page)
- **활동 내역 관리:** 내가 등록한 매물, 저장한 인테리어 프로젝트, 작성한 댓글을 탭(Tab) 형태로 관리합니다.
- **매물 등록:** 사용자가 직접 주소, 가격, 3D 모델 URL을 입력하여 매물을 등록할 수 있는 UI를 제공합니다.

---

## 🛠️ 기술 스택 (Tech Stack)

- **Frontend:** React.js
- **Map API:** Kakao Maps SDK v2
- **3D Engine:** Luma AI WebGL Embed, Matterport SDK
- **UI Components:** Lucide React (Icons), Custom CSS-in-JS
- **Deployment:** Vercel (예정)

---

## 🚀 실행 방법 (Getting Started)

이 프로젝트를 로컬 환경에서 실행하려면 다음 단계가 필요합니다.

### 1. 저장소 클론 및 패키지 설치
```bash
git clone [레포지토리 주소]
cd [프로젝트 폴더명]
npm install