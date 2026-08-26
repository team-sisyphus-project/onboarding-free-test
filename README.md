# hello-world-landing

따뜻한 인사를 전하는 단일 화면 정적 랜딩페이지입니다.

## 구성

```
index.html   # landing-hero 마크업 (Eyebrow / Greeting / Supporting message / Status)
styles.css   # 디자인 토큰(CSS Custom Properties) + landing-hero 스타일
```

빌드 단계가 없는 순수 정적 사이트입니다. `index.html`이 저장소 루트에 있고 모든
에셋은 상대 경로(`./styles.css`)로 참조하므로, 리버스 프록시 뒤 어떤 경로에
붙어도 그대로 동작합니다.

## 로컬 실행 (green-field)

의존성 설치, 마이그레이션, 시드가 필요 없습니다. 저장소를 클론한 뒤 정적 서버로
루트 디렉터리를 서빙하면 됩니다.

```bash
# Python 3
python3 -m http.server "${PORT:-3000}"

# 또는 Node
npx serve -l "${PORT:-3000}" .
```

이후 브라우저에서 `http://localhost:3000` 을 엽니다.

- 데이터베이스: 사용하지 않음 (마이그레이션 없음)
- 시드 데이터: 없음
- 더미 계정/자격 증명: 없음 (인증 기능 없음)

## 디자인 토큰

모든 색상·타이포그래피·간격·모서리·그림자·경계·크기·투명도 값은 `styles.css`
상단 `:root` 블록에 CSS Custom Property로 선언되어 있습니다. 스타일 규칙은 원시
값을 직접 쓰지 않고 항상 토큰을 참조합니다.
