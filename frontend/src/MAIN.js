import React from 'react';
import QuoteSection from './QUOTESELECT'; 
import CalendarSection from './CALENDAR';
import { useNavigate } from 'react-router-dom';
import * as S from './MainStyle'; // 스타일을 별도의 파일로 분리하여 가져옵니다.
import logo from './LOGO.png'; // 로고 이미지 경로를 실제 위치에 맞게 수정하세요

function MainPage() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem('token'); // 로그인 시 저장했던 토큰 삭제
    window.location.href = '/login';   // 로그인 페이지로 이동
  };

  return (
    <div style={S.mainContainer}>
      {/* 1. 상단 미니 바 (로그아웃 버튼 배치) */}
      <div style={S.topNavBar}>
        <img src={logo} alt="Logo" style={{ height: '40px', marginRight: '10px' }} />
        <span style={{ fontWeight: '900', color: '#6200ee', fontSize: '18px' }}>MY PLANNER</span>
        <button onClick={handleLogout} style={S.logoutBtn}>로그아웃</button>
      </div>

      {/* 2. 명언 섹션 (상단 카드 형태) */}
      <div style={{ padding: '0 15px', marginTop: '10px' }}>
        <QuoteSection />
      </div>

      {/* 3. 캘린더/위클리 섹션 (핵심 콘텐츠) */}
      <div style={S.calendarWrapper}>
        <CalendarSection />
      </div>

      {/* 4. AI 코칭 플로팅 버튼 (앱 스타일) */}
      <button 
          onClick={() => navigate('/consultant')}
          style={S.floatingBtn}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
          <span style={{ fontSize: '20px', marginBottom: '2px' }}>✨</span>
          <span>AI 코칭</span>
      </button>
    </div>
  );
}

export default MainPage;