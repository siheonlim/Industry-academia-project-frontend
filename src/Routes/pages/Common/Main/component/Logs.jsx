import React, { useState } from 'react';
import './Logs.css';

const Logs = ({
    logEntries,
    logTitle,
    logContent,
    logRouteName,
    setLogTitle,
    setLogContent,
    setLogRouteName,
    handleLogSubmitFromMain
}) => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggle = (index) => {
        setOpenIndex(prev => (prev === index ? null : index));
    };

    return (
        <div className="logs-wrapper">
            <h2 className="logs-title">항로 이상 감지 로그</h2>

            {/* 기존 로그 출력 영역  */}
            {!logEntries?.length ? (
                <p className="logs-empty">감지 로그가 없습니다.</p>
            ) : (
                <ul className="logs-list">
                    {logEntries.map((log, idx) => (
                        <li key={idx} className="logs-item" onClick={() => toggle(idx)}>
                            <strong>{log.title}</strong>
                            {openIndex === idx && (
                                <div className="logs-detail">
                                    <p><strong>항로:</strong> {log.route_name}</p>
                                    <p><strong>내용:</strong> {log.content}</p>
                                    <p><strong>발송:</strong> {log.admin_name}</p>
                                    <p className="logs-time">{new Date(log.reported_at).toLocaleString()}</p>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}

            {/* 등록 카드 UI */}
            {handleLogSubmitFromMain && (
                <div className="log-form-card">
                    <h3 className="log-form-title">로그 등록</h3>
                    <div className="log-form-group">
                        <input
                            type="text"
                            placeholder="로그 제목"
                            value={logTitle}
                            onChange={(e) => setLogTitle(e.target.value)}
                        />
                    </div>
                    <div className="log-form-group">
                        <textarea
                            placeholder="로그 내용"
                            value={logContent}
                            onChange={(e) => setLogContent(e.target.value)}
                        />
                    </div>
                    <div className="log-form-group">
                        <input
                            type="text"
                            placeholder="항로 이름"
                            value={logRouteName}
                            onChange={(e) => setLogRouteName(e.target.value)}
                        />
                    </div>
                    <button className="log-submit-btn" onClick={handleLogSubmitFromMain}>
                        로그 등록
                    </button>
                </div>
            )}
        </div>
    );
};

export default Logs;
