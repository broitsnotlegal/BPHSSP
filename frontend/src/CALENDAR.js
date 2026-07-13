import React from 'react';
import DailyModal from './DAILY';
import { useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';
import api from './api'; // api.js에서 axios 인스턴스를 가져옵니다.
import * as S from './MainStyle'; // 스타일을 별도의 파일로 분리하여 가져옵니다.

function WeeklyPlanner() {
    const days = ['월요일', '화요일', '수요일', '목요일', '금요일', '토요일', '일요일'];
    const daymapping = {
        '월요일': 'mon', '화요일': 'tue', '수요일': 'wed', 
        '목요일': 'thu', '금요일': 'fri', '토요일': 'sat', '일요일': 'sun'
    };
    const getBackgroundColor = (day) => {
        if (day === '토요일') return '#e3f2fd'; // 연한 파랑
        if (day === '일요일') return '#ffebee'; // 연한 빨강
        return '#ffffff'; // 기본 흰색
    };
    const [isModalOpen, setIsModalOpen] = useState(false); 
    const [selectedDay, setSelectedDay] = useState('');
    const [plans, setPlans] = useState([]);
    const handleOpenModal = (day) => {
        setSelectedDay(day);
        setIsModalOpen(true);
    };
    const fetchData = async () => {
            try {
                const response = await api.get('/api/studyplan/', {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem('access_token')}`
                    }
                });
                console.log('불러오기 성공!:', response.data);
                setPlans(response.data); // 여기서 받아온 데이터를 상태에 저장할 수 있습니다.
            } catch (error) {
                console.error('에러 발생:', error.response?.data);
                console.error('에러 헤더:', error.config?.headers); // <-- 여기서 Authorization이 포함되었는지 확인!
            }
        };
    useEffect(() => {
        
        fetchData();
    }, []); // 빈 배열을 넣으면 처음 렌더링될 때 딱 한 번 실행됩니다.


  return (
        // 1. 전체를 감싸는 가로 스크롤 컨테이너
        <div style={{ 
            width: '100%', 
            overflowX: 'auto', 
            WebkitOverflowScrolling: 'touch',
            padding: '10px 0' 
        }}>
            {/* 2. 요일들을 나열하는 플렉스 박스 (최소 너비를 주어 스크롤 발생시킴) */}
            <div style={{ 
                display: 'flex', 
                gap: '12px', 
                padding: '0 20px', 
                minWidth: 'max-content' // 내용물만큼 가로로 길어지게 함
            }}>
                {days.map((day) => (
                    <div 
                        key={day} 
                        onClick={() => handleOpenModal(day)}
                        style={{ 
                            width: '140px', // 모바일에서 보기 딱 좋은 너비
                            minHeight: '400px', 
                            backgroundColor: '#ffffff',
                            borderRadius: '16px',
                            padding: '15px',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                            cursor: 'pointer',
                            border: '1px solid #bababa',
                        }}
                    >
                        {/* 요일 헤더 */}
                        <h3 style={{ 
                            fontSize: '16px', 
                            margin: '0 0 15px 0', 
                            color: day === '일요일' ? '#ff4d4d' : day === '토요일' ? '#4d7cff' : '#333',
                            textAlign: 'center',
                            borderBottom: '2px solid #bababa',
                            paddingBottom: '10px'
                        }}>
                            {day}
                        </h3>

                        {/* 할 일 목록 섹션 */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {plans
                                .filter((plan) => plan.day_of_week === daymapping[day])
                                .sort((a, b) => a.start_time.localeCompare(b.start_time)) // 시간순 정렬
                                .map((plan) => (
                                    <div key={plan.id} style={{ 
                                        backgroundColor: '#f3e8ff', // 연한 보라색 배경
                                        padding: '10px',
                                        borderRadius: '10px',
                                        borderLeft: '4px solid #6200ee' // 보라색 포인트 선
                                    }}>
                                        <div style={{ 
                                            fontSize: '11px', 
                                            fontWeight: 'bold', 
                                            color: '#6200ee',
                                            marginBottom: '4px'
                                        }}>
                                            {plan.start_time.substring(0, 5)} - {plan.end_time.substring(0, 5)}
                                        </div>
                                        <div style={{ 
                                            fontSize: '13px', 
                                            color: '#333',
                                            lineHeight: '1.4',
                                            wordBreak: 'break-all'
                                        }}>
                                            {plan.task_content}
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <DailyModal 
                    day={selectedDay} 
                    onClose={() => {
                        setIsModalOpen(false);
                        fetchData();
                    }}
                    refreshMain={fetchData}
                />
            )}
        </div>
    );
}

export default WeeklyPlanner;