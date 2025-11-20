# Cosmo - 습관 형성 플랫폼

Cosmo는 습관을 형성하고 관리하는 웹 플랫폼입니다.

## 프로젝트 소개

이 프로젝트는 피그마 디자인을 기반으로 제작된 습관 추적 웹 애플리케이션입니다.

## 주요 기능

- **로그인/회원가입**: 사용자 인증 기능
- **나의 습관목록**: 개인 습관 관리 및 추적
- **습관 카드**: 각 습관의 진행 상황을 시각적으로 확인
- **반응형 디자인**: 다양한 디바이스에서 최적화된 경험

## 기술 스택

- HTML5
- CSS3
- JavaScript (Vanilla)
- Pretendard 폰트

## 시작하기

### 로컬에서 실행하기

1. 레포지토리 클론
```bash
git clone https://github.com/eunseongHong/mcp-test.git
cd mcp-test
```

2. 브라우저에서 `index.html` 파일 열기

또는 로컬 서버 실행:
```bash
# Python 3
python -m http.server 8000

# Node.js (http-server 필요)
npx http-server
```

## 파일 구조

```
mcp-test/
├── index.html          # 메인 HTML 파일
├── styles.css          # 스타일시트
├── script.js           # JavaScript 로직
├── habit-tracker.html  # 습관 추적 페이지 (대체 버전)
├── habit-tracker.css   # 습관 추적 스타일
├── habit-tracker.js    # 습관 추적 로직
└── README.md           # 프로젝트 문서
```

## 배포

이 프로젝트는 GitHub Pages를 통해 배포됩니다.

### GitHub Pages 활성화 방법

1. GitHub 저장소로 이동: https://github.com/eunseongHong/mcp-test
2. **Settings** 탭 클릭
3. 왼쪽 사이드바에서 **Pages** 선택
4. **Source** 섹션에서:
   - **Deploy from a branch** 선택
   - Branch: `main` 선택
   - Folder: `/ (root)` 선택
   - **Save** 클릭

또는 GitHub Actions를 사용하려면:
- **Source**에서 **GitHub Actions** 선택

배포가 완료되면 (몇 분 소요) 다음 URL에서 사이트를 확인할 수 있습니다:
- https://eunseongHong.github.io/mcp-test/

## 라이선스

이 프로젝트는 개인 프로젝트입니다.

## 작성자

eunseongHong

