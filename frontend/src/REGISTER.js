import React, { useState } from 'react';
import axios from 'axios';
import * as S from './LoginAndRegisterStyle'; // 스타일을 별도의 파일로 분리하여 가져옵니다.
import logo from './LOGO.png'; // 로고 이미지 경로를 실제 위치에 맞게 수정하세요

function Register() {
  const [formData, setFormData] = useState({
    student_id: '',
    password: '',
    name: '' // 필요한 정보가 더 있다면 추가하세요
  });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://15.135.172.207:8000/api/register/', formData);
      alert('회원가입 성공! 로그인 페이지로 이동합니다.');
      window.location.href = '/login'; // 가입 후 로그인 페이지로
    } catch (error) {
      alert('회원가입 실패: 정보를 다시 확인해주세요.');
    }
  };

  return (
    <div style={S.mobileContainerStyle}>
      <div style={S.loginCardStyle}>
        {/* 상단 로고 및 타이틀 */}
        <img src={logo} alt="로고" style={{ width: '250px', marginBottom: '16px' }} />
        <h1 style={{ fontSize: '24px', fontWeight: '800', marginBottom: '8px', color: '#1a1a1a' }}>
          신규 가입
        </h1>
        <p style={{ fontSize: '14px', color: '#777', marginBottom: '32px' }}>
          나만의 스마트한 학습 관리를 시작하세요.
        </p>

        <form onSubmit={handleRegister}>
          {/* 이름 입력 */}
          <div style={S.inputGroupStyle}>
            <label style={S.labelStyle}>이름</label>
            <input
              style={S.inputStyle}
              type="text"
              placeholder="실명을 입력해주세요"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          {/* 학번(ID) 입력 */}
          <div style={S.inputGroupStyle}>
            <label style={S.labelStyle}>학번 (아이디)</label>
            <input
              style={S.inputStyle}
              type="text"
              placeholder="학번을 입력해주세요"
              value={formData.student_id}
              onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
              required
            />
          </div>

          {/* 비밀번호 입력 */}
          <div style={S.inputGroupStyle}>
            <label style={S.labelStyle}>비밀번호</label>
            <input
              style={S.inputStyle}
              type="password"
              placeholder="비밀번호를 입력해주세요"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>

          {/* 가입 버튼 */}
          <button type="submit" style={S.mainButtonStyle}>
            회원가입 하기
          </button>
        </form>

        {/* 로그인 페이지 이동 */}
        <button 
          onClick={() => window.location.href = '/login'} 
          style={S.linkButtonStyle}
        >
          이미 계정이 있으신가요? 로그인
        </button>
      </div>
    </div>
  );
}

export default Register;