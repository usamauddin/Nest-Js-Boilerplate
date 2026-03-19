import { PrismaService } from './../prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import * as OneSignal from '@onesignal/node-onesignal';

const appKeyProvider = {
  getToken() {
    return process.env.ONE_SIGNAL_REST_API_KEY;
  },
};

@Injectable()
export class NotificationsService {
  private readonly configuration: OneSignal.Configuration;
  private readonly client: OneSignal.DefaultApi;

  constructor(private prismaService: PrismaService) {
    this.configuration = OneSignal.createConfiguration({
      authMethods: {
        rest_api_key: {
          tokenProvider: appKeyProvider as any,
        },
      },
    });

    this.client = new OneSignal.DefaultApi(this.configuration);
  }

  async sendNotification(heading, message, FCM_token, url) {
    try {
      const notification = new OneSignal.Notification();
      notification.app_id = process.env.ONE_SIGNAL_APP_ID as any;

      notification.headings = { en: heading };
      notification.contents = {
        en: message,
      };

      notification.url = url;

      notification.include_subscription_ids = [
        // '27d46c19-4eda-40d3-b9ef-a009f24868ef',
        FCM_token,
      ];
      const notifications = await this.client.createNotification(notification);
    } catch (error) {
      console.error('Error sending notification:', error);
    }
  }

  // async sendAndSaveNotification(body) {
  //   try {
  //     console.log(body);
  //     const { user_id, title, message, route } = body;
  //     const user = await this.prismaService.recruiters.findUnique({
  //       where: { id: user_id },
  //     });

  //     if (user?.fcm_token) {
  //       this.sendNotification(
  //         title,
  //         message,
  //         user.fcm_token,
  //         `${process.env.FRONTEND_URL}${route}`,
  //       );
  //     }

  //     this.saveNotification({
  //       user_id: user.id,
  //       title: title,
  //       message: message,
  //       route,
  //     });
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  // async saveNotification(body) {
  //   try {
  //     await this.prismaService.notifications.create({
  //       data: body,
  //     });
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }

  // async applyFilter(body) {
  //   try {
  //     const where = { user_id: body?.user_id } as any;

  //     if (body?.start_date) {
  //       const start = new Date(body?.start_date);
  //       start.setUTCHours(0, 0, 0, 0);

  //       const end = body?.end_date
  //         ? new Date(body?.end_date)
  //         : new Date(body?.start_date);
  //       end.setUTCHours(23, 59, 59, 999);

  //       where.created_at = {
  //         gte: start,
  //         lte: end,
  //       };
  //     }

  //     const data = await this.prismaService.notifications.findMany({
  //       where,
  //       skip: (body?.skip - 1) * body?.take,
  //       take: body?.take,
  //       orderBy: { id: 'desc' },
  //     });

  //     const count = await this.prismaService.notifications.count({ where });
  //     const unread = await this.prismaService.notifications.count({
  //       where: { ...where, is_read: false },
  //     });

  //     return {
  //       message: 'Filtered data',
  //       statusCode: 200,
  //       data: { unread, count, data },
  //     };
  //   } catch (error) {
  //     throw error;
  //   }
  // }

  // async markNotificationAsRead(body) {
  //   try {
  //     const { notification_ids } = body;
  //     const notifications = await this.prismaService.notifications.findMany({
  //       where: { id: { in: notification_ids } },
  //     });

  //     const data = await this.prismaService.notifications.updateMany({
  //       where: { id: { in: notifications.map((item) => item.id) } },
  //       data: { is_read: true },
  //     });

  //     return {
  //       message: 'Notifications read',
  //       statusCode: 200,
  //       data,
  //     };
  //   } catch (error) {
  //     throw error;
  //   }
  // }
}
