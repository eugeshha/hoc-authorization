import { Component } from 'react';
import './AdminPanel.css';

/** Компонент админской панели, доступный только администраторам. */
class AdminPanel extends Component {
  render() {
    return (
      <div className="admin-panel">
        <h2 className="admin-panel-title">Админская панель</h2>
        <div className="admin-panel-content">
          <div className="admin-section">
            <h3>Управление пользователями</h3>
            <p>Здесь вы можете управлять пользователями системы.</p>
          </div>
          <div className="admin-section">
            <h3>Настройки системы</h3>
            <p>Конфигурация и параметры системы.</p>
          </div>
          <div className="admin-section">
            <h3>Логи и статистика</h3>
            <p>Просмотр логов и аналитики.</p>
          </div>
        </div>
      </div>
    );
  }
}

export default AdminPanel;
