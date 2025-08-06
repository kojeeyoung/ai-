// API 키 로컬스토리지 저장/불러오기
const apikeyInput = document.getElementById('apikey');
const saveBtn = document.getElementById('save-apikey');
const generateBtn = document.getElementById('generate');
const topicInput = document.getElementById('topic');
const lyricsOutput = document.getElementById('lyrics-output');
const copyBtn = document.getElementById('copy-lyrics');

// API 키 불러오기
window.addEventListener('DOMContentLoaded', () => {
  const savedKey = localStorage.getItem('gemini_api_key');
  if (savedKey) {
    apikeyInput.value = savedKey;
  }
});

// API 키 저장
saveBtn.addEventListener('click', () => {
  localStorage.setItem('gemini_api_key', apikeyInput.value);
  saveBtn.textContent = '저장됨!';
  setTimeout(() => saveBtn.textContent = '저장', 1200);
});

// SUNO 양식 예시 (주석)
// [가사]
// [Verse]
// ...
// [Chorus]
// ...
// [Style]
// 스타일: K-pop, 발라드 등

// 가사 생성
async function generateLyrics() {
  const topic = topicInput.value.trim();
  const apikey = apikeyInput.value.trim();
  if (!topic) {
    alert('주제/내용을 입력하세요!');
    return;
  }
  if (!apikey) {
    alert('API 키를 입력하세요!');
    return;
  }
  lyricsOutput.textContent = '가사 생성 중...';
  try {
    // Gemini API 호출 (예시, 실제 엔드포인트/파라미터는 API 문서 참고)
    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=' + apikey, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `다음 주제에 맞는 노래 가사와 어울리는 노래 스타일을 SUNO AI 양식에 맞게 한국어로 작성해줘.\n주제: ${topic}\n\n[가사]\n[Verse]\n[Chorus]\n[Style]\n(예시: 스타일: K-pop, 발라드, 락 등)`
          }]
        }]
      })
    });
    if (!response.ok) throw new Error('API 오류');
    const data = await response.json();
    // Gemini 응답에서 가사 추출 (실제 응답 구조에 따라 수정 필요)
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '가사 생성 실패';
    lyricsOutput.textContent = text;
  } catch (e) {
    lyricsOutput.textContent = '가사 생성 중 오류가 발생했습니다.';
  }
}

generateBtn.addEventListener('click', generateLyrics);

// 복사 기능
copyBtn.addEventListener('click', () => {
  const text = lyricsOutput.textContent;
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => {
    copyBtn.textContent = '복사됨!';
    setTimeout(() => copyBtn.textContent = '복사하기', 1200);
  });
});