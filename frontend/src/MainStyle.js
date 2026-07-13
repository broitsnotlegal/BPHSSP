// src/MainStyle.js

export const mainContainer = {
    width: '100%',
    maxWidth: '430px', // 최신 아이폰 사이즈 기준
    margin: '0 auto',
    minHeight: '100vh',
    backgroundColor: '#F8F9FA',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
};

export const topNavBar = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 20px',
    backgroundColor: '#fff',
    borderBottom: '1px solid #eee',
};

export const logoutBtn = {
    padding: '6px 12px',
    fontSize: '12px',
    color: '#FF4D4D',
    border: '1px solid #FF4D4D',
    borderRadius: '20px',
    backgroundColor: 'transparent',
    cursor: 'pointer',
};

export const floatingBtn = {
    position: 'fixed',
    bottom: '30px',
    right: '20px',
    width: '64px',
    height: '64px',
    borderRadius: '32px',
    backgroundColor: '#6200ee',
    color: 'white',
    border: 'none',
    fontSize: '13px',
    fontWeight: 'bold',
    cursor: 'pointer',
    boxShadow: '0 8px 24px rgba(98, 0, 238, 0.35)',
    zIndex: 9999,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    lineHeight: '1.2',
    transition: 'transform 0.2s ease',
};
// CalendarSection을 감싸는 컨테이너
export const calendarWrapper = {
    width: '100%',
    overflowX: 'auto', // 가로 스크롤 허용
    WebkitOverflowScrolling: 'touch', // 모바일에서 부드러운 스크롤
    marginTop: '20px',
    backgroundColor: '#fff',
    borderRadius: '16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
};

// 실제 테이블 스타일
export const weeklyTable = {
    display: 'flex', // 표 대신 flex로 구성하면 제어가 쉽습니다
    minWidth: '800px', // 요일당 약 115px씩 확보 (7일 기준)
    padding: '10px 0',
};

export const dayColumn = {
    flex: '1',
    minWidth: '110px', // 각 요일의 최소 너비 보장
    borderRight: '1px solid #f0f0f0',
    textAlign: 'center',
};

export const dayHeader = {
    padding: '10px 0',
    fontWeight: 'bold',
    fontSize: '14px',
    color: '#333',
    borderBottom: '2px solid #6200ee',
    marginBottom: '8px',
};