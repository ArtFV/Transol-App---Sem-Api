export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface DashboardStats {
  totalProjects: number;
  activeProjects: number;
  completedTasks: number;
  pendingTasks: number;
}

export interface Activity {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: "project" | "task" | "message" | "update";
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
  type: "info" | "warning" | "success";
}

export interface ExploreCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  count: number;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const fakeApi = {
  login: async (email: string, _password: string): Promise<{ user: User; token: string }> => {
    await delay(800);
    if (!email.includes("@")) {
      throw new Error("Email invalido");
    }
    return {
      user: {
        id: "usr_001",
        name: "Usuario",
        email,
      },
      token: "fake-jwt-token-abc123",
    };
  },

  getDashboardStats: async (): Promise<DashboardStats> => {
    await delay(400);
    return {
      totalProjects: 12,
      activeProjects: 5,
      completedTasks: 48,
      pendingTasks: 7,
    };
  },

  getActivities: async (): Promise<Activity[]> => {
    await delay(400);
    return [
      {
        id: "act_1",
        title: "Novo projeto criado",
        description: "Projeto Mobile App foi adicionado",
        timestamp: "2 min atras",
        type: "project",
      },
      {
        id: "act_2",
        title: "Tarefa concluida",
        description: "Design da tela de login finalizado",
        timestamp: "15 min atras",
        type: "task",
      },
      {
        id: "act_3",
        title: "Mensagem recebida",
        description: "Nova mensagem de equipe de design",
        timestamp: "1h atras",
        type: "message",
      },
      {
        id: "act_4",
        title: "Atualizacao do sistema",
        description: "Versao 2.1.0 disponivel",
        timestamp: "3h atras",
        type: "update",
      },
      {
        id: "act_5",
        title: "Tarefa atribuida",
        description: "Implementar API de pagamentos",
        timestamp: "5h atras",
        type: "task",
      },
      {
        id: "act_6",
        title: "Projeto atualizado",
        description: "Backend refatorado com sucesso",
        timestamp: "1 dia atras",
        type: "project",
      },
    ];
  },

  getNotifications: async (): Promise<Notification[]> => {
    await delay(400);
    return [
      {
        id: "not_1",
        title: "Boas-vindas!",
        message: "Bem-vindo ao AppManager. Explore suas funcionalidades.",
        read: false,
        timestamp: "Agora",
        type: "info",
      },
      {
        id: "not_2",
        title: "Tarefa pendente",
        message: "Voce tem 3 tarefas aguardando revisao.",
        read: false,
        timestamp: "30 min atras",
        type: "warning",
      },
      {
        id: "not_3",
        title: "Deploy realizado",
        message: "O deploy do projeto foi concluido com sucesso.",
        read: true,
        timestamp: "2h atras",
        type: "success",
      },
    ];
  },

  getExploreCategories: async (): Promise<ExploreCategory[]> => {
    await delay(400);
    return [
      { id: "cat_1", title: "Projetos", description: "Gerencie seus projetos", iconName: "folder-open", count: 12 },
      { id: "cat_2", title: "Tarefas", description: "Acompanhe suas tarefas", iconName: "check-circle", count: 55 },
      { id: "cat_3", title: "Equipe", description: "Colabore com sua equipe", iconName: "users", count: 8 },
      { id: "cat_4", title: "Relatorios", description: "Visualize metricas", iconName: "bar-chart-2", count: 15 },
      { id: "cat_5", title: "Mensagens", description: "Comunicacao interna", iconName: "message-circle", count: 23 },
      { id: "cat_6", title: "Calendario", description: "Agenda e eventos", iconName: "calendar", count: 6 },
    ];
  },
};
