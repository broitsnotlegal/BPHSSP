import React, { useState } from 'react';
import api from './api'; // api.js에서 axios 인스턴스를 가져옵니다.
import * as S from './LoginAndRegisterStyle';
import { useNavigate } from 'react-router-dom';
import logo from './LOGO.png'; // 로고 이미지 경로를 실제 위치에 맞게 수정하세요

function Login() {
  const [student_id, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const handleLogin = async (e) => {
    e.preventDefault(); // 폼 제출 시 페이지 새로고침 방지

    try {
      // 장고 서버로 로그인 요청 전송
      const response = await api.post('/api/login/', {
        student_id: student_id,
        password: password,
      });
      console.log('로그인 성공:', response.data);
      // 서버로부터 받은 토큰 저장
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);

      alert('로그인 성공!');
      // 성공 후 메인 페이지로 이동하거나 특정 로직 수행
      window.location.href = '/main'; 

    } catch (error) {
      console.error('로그인 실패:', error);
      alert('로그인에 실패했습니다. 아이디와 비밀번호를 확인해주세요.');
    }
  };

  return (
    <div style={S.mobileContainerStyle}>
      <div style={S.loginCardStyle}>
        <img src={logo} alt="로고" style={{ width: '250px', marginBottom: '16px' }} />
        <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '32px' }}>로그인</h1>

        <form onSubmit={handleLogin}>
          <div style={S.inputGroupStyle}>
            <label style={S.labelStyle}>학번 (아이디)</label>
            <input
              style={S.inputStyle}
              type="text"
              placeholder="학번을 입력하세요"
              value={student_id}
              // 💡 이 부분이 누락되면 입력이 안 됩니다!
              onChange={(e) => setStudentId(e.target.value)}
              required
            />
          </div>

          <div style={S.inputGroupStyle}>
            <label style={S.labelStyle}>비밀번호</label>
            <input
              style={S.inputStyle}
              type="password"
              placeholder="비밀번호 입력"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" style={S.mainButtonStyle}>
            로그인하기
          </button>
        </form>

        <button 
          onClick={() => window.location.href = '/register'} 
          style={S.linkButtonStyle}
        >
          처음이신가요? 회원가입
        </button>
      </div>
    </div>
  );
}

export default Login;