const aiEngine = require('../services/ai-engine');

// @route POST /api/ai/estimate-points
exports.estimatePoints = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    const result = await aiEngine.estimateStoryPoints(req.user.organizationId, title, description);
    res.json(result);
  } catch (error) { next(error); }
};

// @route GET /api/ai/sprint-risk/:sprintId
exports.getSprintRisk = async (req, res, next) => {
  try {
    const result = await aiEngine.calculateSprintRisk(req.user.organizationId, req.params.sprintId);
    res.json(result);
  } catch (error) { next(error); }
};

// @route GET /api/ai/delays/:projectId
exports.getDelays = async (req, res, next) => {
  try {
    const result = await aiEngine.predictDelays(req.user.organizationId, req.params.projectId);
    res.json(result);
  } catch (error) { next(error); }
};

// @route GET /api/ai/workload
exports.getWorkload = async (req, res, next) => {
  try {
    const result = await aiEngine.getWorkloadDistribution(req.user.organizationId);
    res.json(result);
  } catch (error) { next(error); }
};

// @route GET /api/ai/bottlenecks/:projectId
exports.getBottlenecks = async (req, res, next) => {
  try {
    const result = await aiEngine.detectBottlenecks(req.user.organizationId, req.params.projectId);
    res.json(result);
  } catch (error) { next(error); }
};

// @route GET /api/ai/suggest-assignee/:projectId
exports.suggestAssignee = async (req, res, next) => {
  try {
    const result = await aiEngine.suggestAssignment(req.user.organizationId, req.params.projectId);
    res.json(result);
  } catch (error) { next(error); }
};

// @route GET /api/ai/velocity/:projectId
exports.getVelocity = async (req, res, next) => {
  try {
    const result = await aiEngine.getVelocity(req.user.organizationId, req.params.projectId);
    res.json(result);
  } catch (error) { next(error); }
};

// @route GET /api/ai/productivity/:projectId
exports.getProductivity = async (req, res, next) => {
  try {
    const result = await aiEngine.getProductivity(req.user.organizationId, req.params.projectId);
    res.json(result);
  } catch (error) { next(error); }
};

// @route GET /api/ai/retrospective/:sprintId
exports.getRetrospective = async (req, res, next) => {
  try {
    const result = await aiEngine.generateRetrospective(req.user.organizationId, req.params.sprintId);
    res.json(result);
  } catch (error) { next(error); }
};

// @route GET /api/ai/prioritize/:sprintId
exports.getPrioritization = async (req, res, next) => {
  try {
    const result = await aiEngine.suggestPrioritization(req.user.organizationId, req.params.sprintId);
    res.json(result);
  } catch (error) { next(error); }
};

// @route GET /api/ai/insights/:projectId
exports.getInsights = async (req, res, next) => {
  try {
    const result = await aiEngine.getInsights(req.user.organizationId, req.params.projectId);
    res.json(result);
  } catch (error) { next(error); }
};

// @route POST /api/ai/train
exports.trainModels = async (req, res, next) => {
  try {
    await aiEngine.trainModels(req.user.organizationId);
    res.json({ message: 'Models trained successfully' });
  } catch (error) { next(error); }
};
