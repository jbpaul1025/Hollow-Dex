import './ProgressBar.css';

function ProgressBar({ completed, total }) {
    const percentage = total > 0
        ? Math.round((completed / total) * 100)
        : 0;

    return (
        <div className="progress-container">
            <h2>Completion Percent</h2>

            <div className="progress-row">
                <div className="progress-bar">
                    <div
                        className="progress-fill"
                        style={{ width: `${percentage}%` }}
                    ></div>
                </div>

                <span>{percentage}%</span>
            </div>
        </div>
    );
}

export default ProgressBar;