import { Component } from 'react';
import './UserPanel.css';

/** Компонент панели пользователя, доступный пользователям и администраторам. */
class UserPanel extends Component {
  render() {
    return (
      <div className="user-panel">
        <h2 className="user-panel-title">Панель пользователя</h2>
        <div className="user-panel-content">
          <div className="user-section">
            <h3>Мой профиль</h3>
            <p>Просмотр и редактирование личной информации.</p>
          </div>
          <div className="user-section">
            <h3>Мои заказы</h3>
            <p>История и статус ваших заказов.</p>
          </div>
          <div className="user-section">
            <h3>Настройки</h3>
            <p>Персональные настройки аккаунта.</p>
          </div>
        </div>
      </div>
    );
  }
}

export default UserPanel;
