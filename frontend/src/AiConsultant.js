import React, { useState, useEffect } from 'react';
import api from './api';
import { useNavigate } from 'react-router-dom';

function Consultant() {
    const [step, setStep] = useState(1);
    const [weeklyPlans, setWeeklyPlans] = useState([]);
    const [loading, setLoading] = useState(false);
    const [report, setReport] = useState('');
    const [aiPlanData, setAiPlanData] = useState([]);
    const [aiAdvice, setAiAdvice] = useState(''); // 조언 저장용
    const [inputs, setInputs] = useState({
        freeDay: '월요일',
        freeStartTime: '14:00',
        freeEndTime: '16:00',
        mockScore: ''
    });

    const navigate = useNavigate();
    const [freeSlots, setFreeSlots] = useState({
        "월요일": { start: '18:00', end: '22:00' },
        "화요일": { start: '18:00', end: '22:00' },
        "수요일": { start: '18:00', end: '22:00' },
        "목요일": { start: '18:00', end: '22:00' },
        "금요일": { start: '18:00', end: '22:00' },
        "토요일": { start: '10:00', end: '20:00' },
        "일요일": { start: '10:00', end: '20:00' },
    });
    const [mockScore, setMockScore] = useState('');

    // 가용 시간 변경 핸들러
    const handleTimeChange = (day, field, value) => {
        setFreeSlots(prev => ({
            ...prev,
            [day]: { ...prev[day], [field]: value }
        }));
    };

    // 현재 저장된 위클리 플랜 미리 로드
    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const response = await api.get('/api/studyplan/');
                setWeeklyPlans(response.data);
            } catch (err) {
                console.error("데이터 로드 실패", err);
            }
        };
        fetchPlans();
    }, []);

    const generateFullPlan = async () => {
        if (!mockScore.trim()) return alert("성적과 목표를 입력해주세요!");
        setLoading(true);
        try {
            const response = await api.post('/api/studyplan/generate_ai_plan/', {
                free_time: freeSlots,
                mock_scores: mockScore,
                mode: "full_generation" 
            });
            
            // 백엔드에서 준 JSON 데이터를 상태에 저장
            setAiPlanData(response.data.new_plan);
            setAiAdvice(response.data.advice); // 조언도 상태에 저장
            setStep(2);
        } catch (err) {
            console.error(err);
            alert("AI 스케줄 생성 중 오류가 발생했습니다.");
        } finally {
            setLoading(false);
        }
    };
    const saveToMyPlanner = async () => {
        
        if (!aiPlanData || aiPlanData.length === 0) {
            alert("저장할 플랜이 없습니다.");
            return;
        }
        if (!window.confirm("기존의 모든 플랜은 삭제하고 생성된 모든 일정을 내 플래너에 저장하시겠습니까?")) {
            return;
        }
        
        setLoading(true);
        try {
            await api.delete('/api/studyplan/clear_all/');
            console.log("기존 일정 삭제 완료");
                    // 3. AI가 준 데이터 배열을 순회하며 하나씩 POST 요청
                // Promise.all을 사용하면 병렬로 빠르게 저장할 수 있습니다.
                await Promise.all(
                    aiPlanData.map(plan => 
                        api.post('/api/studyplan/', {
                            day_of_week: plan.day_of_week,
                            start_time: plan.start_time,
                            end_time: plan.end_time,
                            task_content: plan.task_content
                        })
                    )
                );

                alert("일주일치 AI 플랜이 성공적으로 저장되었습니다! 메인 화면에서 확인하세요.");
                navigate('/main'); // 4. 저장 완료 후 메인 페이지로 이동
            } catch (err) {
                console.error("저장 실패:", err);
                alert("일정 저장 중 오류가 발생했습니다. 다시 시도해주세요.");
            } finally {
                setLoading(false);
            }
        };
    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                <h2 style={{ color: '#6200ee', textAlign: 'center' }}>AI 자동 스케줄 생성기</h2>
                
                {step === 1 && (
                    <div>
                        <p style={descStyle}>요일별 공부 가능한 시간을 설정하고 성적을 입력하세요.</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                            <button 
                                onClick={() => navigate('/main')} 
                                style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: '14px' }}
                            >
                                ◀ 메인으로 돌아가기
                            </button>
                            
                            <div style={{ width: '80px' }}></div> {/* 균형을 위한 빈 공간 */}
                        </div>
                        {/* 요일별 입력창 */}
                        <div style={scrollAreaStyle}>
                            {Object.keys(freeSlots).map(day => (
                                <div key={day} style={timeRowStyle}>
                                    <span style={{ fontWeight: 'bold', width: '60px' }}>{day}</span>
                                    <input type="time" value={freeSlots[day].start} onChange={(e) => handleTimeChange(day, 'start', e.target.value)} style={timeInputStyle} />
                                    <span>~</span>
                                    <input type="time" value={freeSlots[day].end} onChange={(e) => handleTimeChange(day, 'end', e.target.value)} style={timeInputStyle} />
                                </div>
                            ))}
                        </div>

                        <div style={{ marginTop: '20px' }}>
                            <label style={labelStyle}>최근 성적 및 목표 (상세할수록 좋습니다)</label>
                            <textarea 
                                value={mockScore} 
                                onChange={(e) => setMockScore(e.target.value)} 
                                style={textareaStyle}
                                placeholder="예: 수학 70점(2점문제 위주로 틀림), 영어 90점. 수학을 집중적으로 올리고 싶어요."
                            />
                        </div>

                        <button onClick={generateFullPlan} disabled={loading} style={primaryButtonStyle}>
                            {loading ? "AI가 최적의 일정을 짜는 중..." : "일주일 전체 계획 자동 생성"}
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <div style={adviceBoxStyle}>
                            <h3 style={{marginTop: 0}}>📢 코치의 한마디</h3>
                            <p style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>{aiAdvice}</p>
                        </div>
                        <h3>AI가 추천하는 일주일 스케줄</h3>
                        <div style={scrollAreaStyle}>
                            <table style={tableStyle}>
                                <thead>
                                    <tr style={{ backgroundColor: '#f0f0f0' }}>
                                        <th>요일</th>
                                        <th>시간</th>
                                        <th>학습 내용</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {aiPlanData && aiPlanData.map((plan, index) => (
                                        <tr key={index}>
                                            <td>{plan.day_of_week}</td>
                                            <td>{plan.start_time}~{plan.end_time}</td>
                                            <td>{plan.task_content}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                            <button onClick={() => setStep(1)} style={secondaryButtonStyle}>다시 설정</button>
                            <button onClick={saveToMyPlanner} style={primaryButtonStyle}>이대로 내 플래너에 저장</button>
                            
                        </div>
                            <button 
                                onClick={() => navigate('/main')} 
                                style={ghostButtonStyle}
                            >
                                참고만 할게요 (저장 없이 나가기)
                            </button>
                        
                    </div>
                )}
            </div>
        </div>
    );
}

// --- Styles (CSS-in-JS) ---
const containerStyle = { padding: '40px 20px', backgroundColor: '#f0f2f5', minHeight: '100vh' };
const cardStyle = { maxWidth: '700px', margin: '0 auto', backgroundColor: '#fff', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' };
const descStyle = { textAlign: 'center', color: '#666', marginBottom: '20px' };
const timeRowStyle = { display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 0', borderBottom: '1px solid #eee' };
const timeInputStyle = { padding: '5px', borderRadius: '5px', border: '1px solid #ccc' };
const scrollAreaStyle = { maxHeight: '400px', overflowY: 'auto', marginBottom: '20px', paddingRight: '10px' };
const labelStyle = { display: 'block', fontWeight: 'bold', marginBottom: '10px' };
const textareaStyle = { width: '100%', height: '100px', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', resize: 'none' };
const tableStyle = { width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' };
const primaryButtonStyle = { flex: 2, padding: '15px', backgroundColor: '#6200ee', color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer', fontWeight: 'bold' };
const secondaryButtonStyle = { flex: 1, padding: '15px', backgroundColor: '#eee', color: '#333', border: 'none', borderRadius: '10px', cursor: 'pointer' };
const adviceBoxStyle = {
    backgroundColor: '#f3e5f5',
    padding: '20px',
    borderRadius: '12px',
    marginBottom: '25px',
    textAlign: 'left',
    borderLeft: '5px solid #6200ee'
};
const ghostButtonStyle = {
    padding: '12px',
    backgroundColor: 'transparent',
    color: '#414141',
    border: '1px solid #ddd',
    borderRadius: '10px',
    cursor: 'pointer',
    fontWeight: 'normal',
    transition: '0.3s'
};

export default Consultant;