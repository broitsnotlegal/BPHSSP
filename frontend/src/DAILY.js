import React, { useState, useEffect } from 'react';
import api from './api'; 

function DailyModal({ day, onClose, children }) {
  // 실제로는 여기서 DB나 부모 컴포넌트의 데이터를 가져와야 합니다.
  const [tasks, setTasks] = useState([]);
  const dayMapping = { '월요일': 'mon', '화요일': 'tue', '수요일': 'wed', '목요일': 'thu', '금요일': 'fri', '토요일': 'sat', '일요일': 'sun' };
  const [newTask, setNewTask] = useState('');
  const [startTime, setStartTime] = useState('09:00');
  const [endTime, setEndTime] = useState('10:00');
  const fetchDailyPlans = async () => {
            try {
                const response = await api.get('/api/studyplan/');
                // 선택한 요일의 데이터만 필터링
                const filtered = response.data.filter(plan => plan.day_of_week === dayMapping[day]);
                setTasks(filtered);
            } catch (err) {
                console.error("데이터 조회 실패", err);
            }
        };
  useEffect(() => {
        fetchDailyPlans();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [day]);

    const handleAddTask = async () => {
        if (!newTask.trim()) return; // 빈 입력 방지
        try {
            await api.post('/api/studyplan/', {
                day_of_week: dayMapping[day],
                task_content: newTask,
                start_time: `${startTime}:00`, 
                end_time: `${endTime}:00`,
                is_completed: false
            });
            setNewTask(''); // 입력창 초기화
            fetchDailyPlans(); // 새로 추가된 데이터를 포함하여 다시 불러오기
            // 새로고침하여 메인 화면 반영
            window.location.reload();
        } catch (err) { 
            console.error("데이터 추가 실패", err);
        }
    };

    const handleDeleteTask = async (id) => {
        if (!window.confirm("정말 삭제하시겠습니까?")) return; // 삭제 확인
        try {
            await api.delete(`/api/studyplan/${id}/`);
            fetchDailyPlans(); // 삭제 후 데이터 다시 불러오기
        } catch (err) {
            console.error("데이터 삭제 실패", err.response?.data);
        }
    };

  const toggleTask = async (task) => {
    try {
      await api.patch(`/api/studyplan/${task.id}/`, { is_completed: !task.is_completed });
      fetchDailyPlans(); // 상태 변경 후 데이터 다시 불러오기
    } catch (err) {
      console.error("데이터 업데이트 실패", err);
    }
  };

  return (
    <div style={modalOverlayStyle}>
        <div style={modalContentStyle}>
            <h2 style={{ margin: '0 0 10px 0', color: '#333' }}>{day} 플랜</h2>
            
            <div style={taskListStyle}>
                {tasks.map(task => (
                    <div key={task.id} style={taskItemStyle}>
                        <div style={{ flex: 1 }}>
                            <span style={{ fontSize: '13px', color: '#888', marginRight: '8px' }}>
                                {task.start_time.slice(0,5)} - {task.end_time.slice(0,5)}
                            </span>
                            <span style={{ fontWeight: '500' }}>{task.task_content}</span>
                        </div>
                        <button onClick={() => handleDeleteTask(task.id)} style={deleteButtonStyle}>삭제</button>
                    </div>
                ))}
            </div>

            <div style={inputContainerStyle}>
                <div style={timeInputGroupStyle}>
                    <input type="time" value={startTime} onChange={(e)=>setStartTime(e.target.value)} style={timeInputStyle} />
                    <span>~</span>
                    <input type="time" value={endTime} onChange={(e)=>setEndTime(e.target.value)} style={timeInputStyle} />
                </div>
                <div style={textInputGroupStyle}>
                    <input type="text" value={newTask} onChange={(e)=>setNewTask(e.target.value)} placeholder="할 일을 입력하세요" style={inputStyle} />
                    <button onClick={handleAddTask} style={addButtonStyle}>추가</button>
                </div>
            </div>

            <button onClick={onClose} style={closeButtonStyle}>닫기</button>
        </div>
    </div>
  );}
// 스타일 예시
const modalOverlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.6)', // 배경을 조금 더 어둡게 해서 집중도 향상
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
};

const modalContentStyle = {
    backgroundColor: 'white',
    padding: '25px',
    borderRadius: '15px',
    width: '100%',
    maxWidth: '450px', // 모바일 고려 최대 너비 설정
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
    display: 'flex',
    flexDirection: 'column',
};

const taskListStyle = {
    marginTop: '20px',
    maxHeight: '250px',
    overflowY: 'auto', // 내용이 많아지면 스크롤 발생
    paddingRight: '5px',
};

const taskItemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid #f0f0f0',
};

const inputContainerStyle = {
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '2px solid #f0f0f0',
};

const timeInputGroupStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '10px',
};

const timeInputStyle = {
    padding: '8px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '14px',
    fontFamily: 'inherit',
};

const textInputGroupStyle = {
    display: 'flex',
    gap: '8px',
};

const inputStyle = {
    flex: 1,
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '15px',
};

const addButtonStyle = {
    padding: '10px 20px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background 0.2s',
};

const deleteButtonStyle = {
    padding: '5px 10px',
    backgroundColor: '#ffeded',
    color: '#ff5252',
    border: '1px solid #ffcfcf',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
};

const closeButtonStyle = {
    marginTop: '15px',
    padding: '10px',
    backgroundColor: '#f5f5f5',
    color: '#666',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
};

export default DailyModal;