import { Component } from 'react';
import './AccessDenied.css';

/** Компонент заглушки, отображающий сообщение об отказе в доступе. */
class AccessDenied extends Component {
  render() {
    return (
      <div className="access-denied">
        <div className="access-denied-content">
          <div className="access-denied-icon">🚫</div>
          <h2 className="access-denied-title">Доступ запрещён</h2>
          <p className="access-denied-message">
            У вас нет прав для просмотра этого раздела.
          </p>
        </div>
      </div>
    );
  }
}

export default AccessDenied;
