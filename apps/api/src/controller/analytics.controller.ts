import { Response } from 'express';
import { clients } from '@repo/db/clients';
import { AuthenticatedRequest } from '../middleware/authMiddleware'; 



export const getDashboardAnalytics = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    // 1. Run parallel database counts and summation aggregates
    const [
      totalRfqsCount,
      pendingQuotationsCount,
      issuedPosCount,
      financialStats,
      recentLogs
    ] = await Promise.all([
      clients.rfq.count(),
      clients.quotation.count({ where: { status: 'SUBMITTED' } }),
      clients.purchaseOrder.count({ where: { status: 'ISSUED' } }),
      clients.invoice.aggregate({
        _sum: {
          totalAmount: true,
          taxAmount: true
        }
      }),
      clients.activityLog.findMany({
        orderBy: { createdAt: 'desc' },
        take: 10, // Pull down the 10 most recent actions for the dashboard timeline
        include: {
          user: { select: { name: true, role: true } }
        }
      })
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        counters: {
          activeRfqs: totalRfqsCount,
          pendingReviews: pendingQuotationsCount,
          activePurchaseOrders: issuedPosCount
        },
        financials: {
          grossSpentVolume: financialStats._sum.totalAmount || 0,
          accumulatedTaxPaid: financialStats._sum.taxAmount || 0
        },
        activityTimeline: recentLogs.map(log => ({
          id: log.id,
          operatorName: log.user.name,
          operatorRole: log.user.role,
          action: log.actionType,
          details: log.description,
          timestamp: log.createdAt
        }))
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to compile ecosystem analytics.' });
  }
};

// GET ALL GLOBAL AUDIT LOGS (For the dedicated Audit Logs screen)
export const getFullAuditLogs = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const logs = await clients.activityLog.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, role: true } }
      }
    });

    res.status(200).json({ status: 'success', data: { logs } });
  } catch (error) {
    res.status(500).json({ message: 'Failed to retrieve systemic audit log trail.' });
  }
};