import { Component } from 'react';
import { withAuthorization } from './hoc/withAuthorization';
import AdminPanel from './components/AdminPanel';
import UserPanel from './components/UserPanel';
import type { CurrentUser } from './types';
import './App.css';

// Оборачиваем компоненты в HOC
const AdminPanelWithAuth = withAuthorization(AdminPanel, ['admin']);
const UserPanelWithAuth = withAuthorization(UserPanel, ['user', 'admin']);

interface AppState {
  currentUser: CurrentUser | null;
}

/** Главный компонент приложения с демонстрацией HOC для контроля доступа. */
class App extends Component<object, AppState> {
  constructor(props: object) {
    super(props);
    this.state = {
      currentUser: null,
    };
  }

  handleLoginAsAdmin = () => {
    this.setState({
      currentUser: { roles: ['admin'] },
    });
  };

  handleLoginAsUser = () => {
    this.setState({
      currentUser: { roles: ['user'] },
    });
  };

  handleLoginAsGuest = () => {
    this.setState({
      currentUser: { roles: ['guest'] },
    });
  };

  handleLogout = () => {
    this.setState({
      currentUser: null,
    });
  };

  render() {
    const { currentUser } = this.state;
    const userRoles = currentUser?.roles || [];

    return (
      <div className="app">
        <div className="container">
          <header className="header">
            <h1 className="title">HOC для контроля доступа</h1>
          </header>

          <div className="auth-section">
            <h2>Управление авторизацией</h2>
            <div className="auth-buttons">
              <button
                className="auth-button admin"
                onClick={this.handleLoginAsAdmin}
              >
                Войти как Администратор
              </button>
              <button
                className="auth-button user"
                onClick={this.handleLoginAsUser}
              >
                Войти как Пользователь
              </button>
              <button
                className="auth-button guest"
                onClick={this.handleLoginAsGuest}
              >
                Войти как Гость
              </button>
              <button
                className="auth-button logout"
                onClick={this.handleLogout}
              >
                Выйти
              </button>
            </div>
            <div className="current-user-info">
              <strong>Текущий пользователь:</strong>{' '}
              {currentUser ? (
                <span className="user-roles">
                  {userRoles.join(', ')}
                </span>
              ) : (
                <span className="no-user">Не авторизован</span>
              )}
            </div>
          </div>

          <div className="panels-section">
            <div className="panel-container">
              <h3 className="panel-label">
                Админская панель (только для администраторов)
              </h3>
              <AdminPanelWithAuth currentUser={currentUser} />
            </div>

            <div className="panel-container">
              <h3 className="panel-label">
                Панель пользователя (для пользователей и администраторов)
              </h3>
              <UserPanelWithAuth currentUser={currentUser} />
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default App;
