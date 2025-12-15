import type { ComponentType } from 'react';
import AccessDenied from '../components/AccessDenied';
import type { AuthorizationProps } from '../types';

/** HOC для контроля доступа к компонентам на основе ролей пользователя. */
export function withAuthorization<P extends object>(
  WrappedComponent: ComponentType<P>,
  allowedRoles: string[]
): ComponentType<P & AuthorizationProps> {
  const AuthorizedComponent = (props: P & AuthorizationProps) => {
    const { currentUser, ...restProps } = props;

    // Проверка наличия пользователя
    if (!currentUser || !currentUser.roles || currentUser.roles.length === 0) {
      return <AccessDenied />;
    }

    // Проверка наличия хотя бы одной разрешенной роли
    const hasAccess = allowedRoles.some((role) => currentUser.roles.includes(role));

    if (!hasAccess) {
      return <AccessDenied />;
    }

    // Доступ разрешен - рендерим оборачиваемый компонент
    return <WrappedComponent {...(restProps as P)} />;
  };

  // Сохраняем имя исходного компонента для удобства отладки
  const displayName = WrappedComponent.displayName || WrappedComponent.name || 'Component';
  AuthorizedComponent.displayName = `withAuthorization(${displayName})`;

  return AuthorizedComponent;
}
