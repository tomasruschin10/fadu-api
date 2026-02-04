"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
exports.__esModule = true;
exports.CommentController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var response_comment_dto_1 = require("./dto/response-comment.dto");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var CommentController = /** @class */ (function () {
    function CommentController(commentService) {
        this.commentService = commentService;
    }
    CommentController.prototype.create = function (commentData, req) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                commentData.user_id = req.user.userId;
                return [2 /*return*/, this.commentService.create(commentData)];
            });
        });
    };
    CommentController.prototype.getAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.commentService.getAll()];
            });
        });
    };
    CommentController.prototype.getRecentComments = function (limit) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.commentService.getRecentComments(limit || 10)];
            });
        });
    };
    CommentController.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.commentService.getById(id)];
            });
        });
    };
    CommentController.prototype.update = function (id, commentData) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.commentService.update(id, commentData)];
            });
        });
    };
    CommentController.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.commentService.softDelete(id)];
            });
        });
    };
    CommentController.prototype.getCommentsByPostId = function (postId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.commentService.getCommentsByPostId(postId)];
            });
        });
    };
    CommentController.prototype.getCommentsByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.commentService.getCommentsByUserId(userId)];
            });
        });
    };
    CommentController.prototype.countCommentsByPostId = function (postId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.commentService.countCommentsByPostId(postId)];
            });
        });
    };
    __decorate([
        (0, common_1.Post)('create'),
        (0, swagger_1.ApiOperation)({ summary: 'Create a new comment' }),
        (0, swagger_1.ApiResponse)({ status: 201, description: 'The comment has been successfully created.', type: response_comment_dto_1.CommentResponseDto }),
        (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.Req)())
    ], CommentController.prototype, "create");
    __decorate([
        (0, common_1.Get)(),
        (0, swagger_1.ApiOperation)({ summary: 'Get all comments' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return all comments.', type: [response_comment_dto_1.CommentResponseDto] })
    ], CommentController.prototype, "getAll");
    __decorate([
        (0, common_1.Get)('recent/:limit'),
        (0, swagger_1.ApiOperation)({ summary: 'Get recent comments' }),
        (0, swagger_1.ApiParam)({ name: 'limit', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return recent comments.', type: [response_comment_dto_1.CommentResponseDto] }),
        __param(0, (0, common_1.Param)('limit', common_1.ParseIntPipe))
    ], CommentController.prototype, "getRecentComments");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Get a comment by id' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the comment.', type: response_comment_dto_1.CommentResponseDto }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Comment not found.' }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], CommentController.prototype, "getById");
    __decorate([
        (0, common_1.Put)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Update a comment' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The comment has been successfully updated.', type: response_comment_dto_1.CommentResponseDto }),
        (0, swagger_1.ApiResponse)({ status: 404, description: 'Comment not found.' }),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
        __param(1, (0, common_1.Body)())
    ], CommentController.prototype, "update");
    __decorate([
        (0, common_1.Delete)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Delete a comment' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 204, description: 'The comment has been successfully deleted.' }),
        (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
        __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe))
    ], CommentController.prototype, "delete");
    __decorate([
        (0, common_1.Get)('post/:postId'),
        (0, swagger_1.ApiOperation)({ summary: 'Get comments by post id' }),
        (0, swagger_1.ApiParam)({ name: 'postId', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the comments for the post.', type: [response_comment_dto_1.CommentResponseDto] }),
        __param(0, (0, common_1.Param)('postId', common_1.ParseIntPipe))
    ], CommentController.prototype, "getCommentsByPostId");
    __decorate([
        (0, common_1.Get)('user/:userId'),
        (0, swagger_1.ApiOperation)({ summary: 'Get comments by user id' }),
        (0, swagger_1.ApiParam)({ name: 'userId', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the comments for the user.', type: [response_comment_dto_1.CommentResponseDto] }),
        __param(0, (0, common_1.Param)('userId', common_1.ParseIntPipe))
    ], CommentController.prototype, "getCommentsByUserId");
    __decorate([
        (0, common_1.Get)('count/:postId'),
        (0, swagger_1.ApiOperation)({ summary: 'Count comments for a post' }),
        (0, swagger_1.ApiParam)({ name: 'postId', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the count of comments for the post.', type: Number }),
        __param(0, (0, common_1.Param)('postId', common_1.ParseIntPipe))
    ], CommentController.prototype, "countCommentsByPostId");
    CommentController = __decorate([
        (0, swagger_1.ApiTags)('Comments'),
        (0, swagger_1.ApiBearerAuth)(),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
        (0, common_1.Controller)('comments')
    ], CommentController);
    return CommentController;
}());
exports.CommentController = CommentController;
