# AI Chatbot

OpenAI API를 서버에서 호출하고, Instagram DM 형태의 웹 UI에서 대화를 이어가는 소형 풀스택 프로젝트입니다.

[라이브 데모](https://ai-chatbot-henna-theta.vercel.app)

## 구현 내용

- Express API에서 사용자·어시스턴트 메시지만 선별해 OpenAI에 전달
- API 키를 브라우저에 노출하지 않고 서버 환경변수로 관리
- 잘못된 입력과 API 오류에 대한 HTTP 응답 처리
- 타이핑 상태와 연속 대화를 지원하는 반응형 채팅 UI
- Vercel 서버리스 배포

## 로컬 실행

```bash
npm install
cp .env.example .env
# .env에 OPENAI_API_KEY 입력
npm start
```

## 환경변수

```env
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
```

## 기술 스택

`Node.js` `Express` `OpenAI API` `HTML` `CSS` `JavaScript` `Vercel`
