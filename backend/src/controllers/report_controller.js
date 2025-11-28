import ReportTemplate from '../models/report_template_model.js';
import Report from '../models/report_model.js';

export const getMyTemplates = async (req, res) => {
  try {
    const { position } = req.user;

    const templates = await ReportTemplate
      .find({ position, isActive: true })
      .sort({ _id: 1 })
      .lean();

    res.json({
      success: true,
      count: templates.length,
      data: templates
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
};

export const getAllTemplates = async (req, res) => {
  try {
    console.log('✅ getAllTemplates called - User:', req.user);
    const templates = await ReportTemplate
      .find({ isActive: true })
      .sort({ _id: 1 })
      .lean();

    console.log(`📊 Повертаємо ${templates.length} шаблонів`);
    res.json({
      success: true,
      count: templates.length,
      data: templates
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Помилка при отриманні шаблонів' });
  }
};

export const submitReport = async (req, res) => {
  try {
    const { templateId, data } = req.body;
    const user = req.user;

    const template = await ReportTemplate.findOne({ _id: templateId, position: user.position }).lean();
    if (!template) {
      return res.status(403).json({ success: false, message: 'Шаблон не знайдено або не належить вашій посаді' });
    }

    const report = new Report({
      templateId: Number(templateId),
      officerId: user.id,
      officerEmail: user.email,
      position: user.position,
      data
    });

    await report.save();

    res.status(201).json({
      success: true,
      message: 'Доповідь успішно подано',
      report
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Помилка при подачі доповіді' });
  }
};

export const getMyReports = async (req, res) => {
  try {
    const reports = await Report
      .find({ officerId: req.user.id })
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, count: reports.length, data: reports });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
};

export const getAllReports = async (req, res) => {
  try {
    // Только admin и ПЧІ могут видеть все
    if (!['admin', 'ПЧІ'].includes(req.user.position) && req.user.role !== 'admin') {
      console.log('❌ Недостатньо прав. User position:', req.user.position, 'Role:', req.user.role);
      return res.status(403).json({ success: false, message: 'Недостатньо прав' });
    }

    console.log('✅ Прави OK. User:', req.user);
    const reports = await Report
      .find({})
      .sort({ createdAt: -1 })
      .lean();

    console.log(`📊 Повертаємо ${reports.length} звітів`);
    res.json({ success: true, count: reports.length, data: reports });
  } catch (error) {
    console.error('❌ Помилка в getAllReports:', error);
    res.status(500).json({ success: false, message: 'Ошибка сервера' });
  }
};

export const getReportById = async (req, res) => {
  try {
    const { id } = req.params;

    const report = await Report.findById(id).lean();
    if (!report) {
      return res.status(404).json({ success: false, message: 'Звіт не знайдено' });
    }

    // Перевіряємо доступ: юзер може бачити тільки свої звіти, або admin може бачити всі
    if (req.user.role !== 'admin' && report.officerId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Недостатньо прав' });
    }

    res.json({ success: true, data: report });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Помилка при отриманні звіту' });
  }
};