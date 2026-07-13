export const mobileContainerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#f8f9fa', // 아주 밝은 회색 배경
    padding: '0 20px',
    fontFamily: "'Pretendard', sans-serif",
};

export const loginCardStyle = {
    width: '100%',
    maxWidth: '400px', // 모바일 최대폭 제한
    backgroundColor: '#ffffff',
    padding: '40px 24px',
    borderRadius: '24px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
    textAlign: 'center',
};

export const inputGroupStyle = {
    marginBottom: '16px',
    textAlign: 'left',
};

export const labelStyle = {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#444',
    marginBottom: '8px',
    marginLeft: '4px',
};

export const inputStyle = {
    width: '100%',
    height: '52px',
    padding: '0 16px',
    borderRadius: '12px',
    border: '1px solid #e0e0e0',
    backgroundColor: '#fdfdfd',
    fontSize: '16px', // 모바일에서 자동 확대 방지를 위해 16px 권장
    boxSizing: 'border-box',
    outline: 'none',
    transition: 'border-color 0.2s',
};

export const mainButtonStyle = {
    width: '100%',
    height: '56px',
    backgroundColor: '#6200ee',
    color: 'white',
    border: 'none',
    borderRadius: '16px',
    fontSize: '18px',
    fontWeight: '700',
    marginTop: '24px',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(98, 0, 238, 0.2)',
};

export const linkButtonStyle = {
    marginTop: '20px',
    background: 'none',
    border: 'none',
    color: '#888',
    fontSize: '14px',
    textDecoration: 'underline',
    cursor: 'pointer',
};