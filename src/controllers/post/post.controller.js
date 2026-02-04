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
exports.PostController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
var post_response_dto_1 = require("./dto/post-response.dto");
var platform_express_1 = require("@nestjs/platform-express");
var PostController = /** @class */ (function () {
    function PostController(postService, firestorageService) {
        this.postService = postService;
        this.firestorageService = firestorageService;
    }
    PostController.prototype.createPost = function (postData, req, file) {
        return __awaiter(this, void 0, void 0, function () {
            var fileUploaded;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        postData.user_id = req.user.userId;
                        return [4 /*yield*/, this.uploadFile(file)];
                    case 1:
                        fileUploaded = _a.sent();
                        return [2 /*return*/, this.postService.createPost(postData, fileUploaded)];
                }
            });
        });
    };
    PostController.prototype.getAllPosts = function (page, per_page, showUnpublished, showDeleted, req) {
        if (page === void 0) { page = '1'; }
        if (per_page === void 0) { per_page = '10'; }
        if (showUnpublished === void 0) { showUnpublished = false; }
        if (showDeleted === void 0) { showDeleted = "false"; }
        return __awaiter(this, void 0, void 0, function () {
            var faculty_id;
            return __generator(this, function (_a) {
                faculty_id = req['facultyId'];
                return [2 /*return*/, this.postService.getAllPosts(page, per_page, Boolean(showDeleted && showDeleted !== 'false'), showUnpublished, faculty_id || null)];
            });
        });
    };
    PostController.prototype.getRecentPosts = function (limit, req) {
        if (limit === void 0) { limit = 10; }
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.postService.getRecentPosts(limit, req.user.userId)];
            });
        });
    };
    PostController.prototype.getPinnedPosts = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.postService.getPinnedPosts()];
            });
        });
    };
    PostController.prototype.searchPosts = function (searchTerm, req) {
        return __awaiter(this, void 0, void 0, function () {
            var faculty_id;
            return __generator(this, function (_a) {
                faculty_id = req['facultyId'];
                return [2 /*return*/, this.postService.searchPosts(searchTerm, faculty_id || null)];
            });
        });
    };
    PostController.prototype.getPostById = function (id, req) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.postService.getPostById(id, +req.user.userId)];
            });
        });
    };
    PostController.prototype.updatePost = function (id, postData) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.postService.updatePost(id, postData)];
            });
        });
    };
    PostController.prototype.togglePostStatus = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.postService.togglePostStatus(id)];
            });
        });
    };
    PostController.prototype.deletePost = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.postService.deletePost(id)];
            });
        });
    };
    PostController.prototype.softDeletePost = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.postService.softDeletePost(id)];
            });
        });
    };
    PostController.prototype.getPostsByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.postService.getPostsByUserId(userId)];
            });
        });
    };
    PostController.prototype.getPostsByThreadId = function (threadId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.postService.getPostsByThreadId(threadId)];
            });
        });
    };
    PostController.prototype.updateLastActivity = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.postService.updateLastActivity(id)];
            });
        });
    };
    PostController.prototype.countPostsByThreadId = function (threadId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/, this.postService.countPostsByThreadId(threadId)];
            });
        });
    };
    PostController.prototype.uploadFile = function (file) {
        return __awaiter(this, void 0, void 0, function () {
            var tm;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (!file)
                            return [2 /*return*/, null];
                        tm = Date.now();
                        return [4 /*yield*/, this.firestorageService.uploadFile('posts', file, tm)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    __decorate([
        (0, common_1.Post)('create'),
        (0, swagger_1.ApiOperation)({ summary: 'Create a new post' }),
        (0, swagger_1.ApiResponse)({ status: 201, description: 'The post has been successfully created.', type: post_response_dto_1.PostResponseDto }),
        (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('image')),
        __param(0, (0, common_1.Body)()),
        __param(1, (0, common_1.Req)()),
        __param(2, (0, common_1.UploadedFile)())
    ], PostController.prototype, "createPost");
    __decorate([
        (0, common_1.Get)('all'),
        (0, swagger_1.ApiOperation)({ summary: 'Get all posts' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return all posts.', type: [post_response_dto_1.PostResponseDto] }),
        __param(0, (0, common_1.Query)('page')),
        __param(1, (0, common_1.Query)('per_page')),
        __param(2, (0, common_1.Query)('showUnpublished', common_1.ParseBoolPipe)),
        __param(3, (0, common_1.Query)('showDeleted')),
        __param(4, (0, common_1.Req)())
    ], PostController.prototype, "getAllPosts");
    __decorate([
        (0, common_1.Get)('recent'),
        (0, swagger_1.ApiOperation)({ summary: 'Get recent posts' }),
        (0, swagger_1.ApiQuery)({ name: 'limit', required: false, type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return recent posts.', type: [post_response_dto_1.PostResponseDto] }),
        __param(0, (0, common_1.Query)('limit')),
        __param(1, (0, common_1.Req)())
    ], PostController.prototype, "getRecentPosts");
    __decorate([
        (0, common_1.Get)('pinned'),
        (0, swagger_1.ApiOperation)({ summary: 'Get pinned posts' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return pinned posts.', type: [post_response_dto_1.PostResponseDto] })
    ], PostController.prototype, "getPinnedPosts");
    __decorate([
        (0, common_1.Get)('search'),
        (0, swagger_1.ApiOperation)({ summary: 'Search posts' }),
        (0, swagger_1.ApiQuery)({ name: 'term', required: true, type: 'string' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return posts matching the search term.', type: [post_response_dto_1.PostResponseDto] }),
        __param(0, (0, common_1.Query)('term')),
        __param(1, (0, common_1.Req)())
    ], PostController.prototype, "searchPosts");
    __decorate([
        (0, common_1.Get)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Get a post by id' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the post.', type: post_response_dto_1.PostResponseDto }),
        __param(0, (0, common_1.Param)('id')),
        __param(1, (0, common_1.Req)())
    ], PostController.prototype, "getPostById");
    __decorate([
        (0, common_1.Put)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Update a post' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The post has been successfully updated.', type: post_response_dto_1.PostResponseDto }),
        __param(0, (0, common_1.Param)('id')),
        __param(1, (0, common_1.Body)())
    ], PostController.prototype, "updatePost");
    __decorate([
        (0, common_1.Put)(':id/toggle-publish'),
        (0, swagger_1.ApiOperation)({ summary: 'Toggle post status' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The post status has been successfully toggled.', type: post_response_dto_1.PostResponseDto }),
        __param(0, (0, common_1.Param)('id'))
    ], PostController.prototype, "togglePostStatus");
    __decorate([
        (0, common_1.Delete)(':id'),
        (0, swagger_1.ApiOperation)({ summary: 'Delete a post' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The post has been successfully deleted.' }),
        __param(0, (0, common_1.Param)('id'))
    ], PostController.prototype, "deletePost");
    __decorate([
        (0, common_1.Delete)(':id/soft'),
        (0, swagger_1.ApiOperation)({ summary: 'Soft delete a post' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The post has been successfully soft deleted.' }),
        __param(0, (0, common_1.Param)('id'))
    ], PostController.prototype, "softDeletePost");
    __decorate([
        (0, common_1.Get)('user/:userId'),
        (0, swagger_1.ApiOperation)({ summary: 'Get posts by user id' }),
        (0, swagger_1.ApiParam)({ name: 'userId', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return posts for the specified user.', type: [post_response_dto_1.PostResponseDto] }),
        __param(0, (0, common_1.Param)('userId'))
    ], PostController.prototype, "getPostsByUserId");
    __decorate([
        (0, common_1.Get)('thread/:threadId'),
        (0, swagger_1.ApiOperation)({ summary: 'Get posts by thread id' }),
        (0, swagger_1.ApiParam)({ name: 'threadId', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return posts for the specified thread.', type: [post_response_dto_1.PostResponseDto] }),
        __param(0, (0, common_1.Param)('threadId'))
    ], PostController.prototype, "getPostsByThreadId");
    __decorate([
        (0, common_1.Put)(':id/activity'),
        (0, swagger_1.ApiOperation)({ summary: 'Update last activity of a post' }),
        (0, swagger_1.ApiParam)({ name: 'id', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'The post activity has been successfully updated.' }),
        __param(0, (0, common_1.Param)('id'))
    ], PostController.prototype, "updateLastActivity");
    __decorate([
        (0, common_1.Get)('count/:threadId'),
        (0, swagger_1.ApiOperation)({ summary: 'Count posts by thread id' }),
        (0, swagger_1.ApiParam)({ name: 'threadId', type: 'number' }),
        (0, swagger_1.ApiResponse)({ status: 200, description: 'Return the count of posts for the specified thread.', type: Number }),
        __param(0, (0, common_1.Param)('threadId'))
    ], PostController.prototype, "countPostsByThreadId");
    PostController = __decorate([
        (0, swagger_1.ApiTags)('Posts'),
        (0, common_1.Controller)('posts'),
        (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard)
    ], PostController);
    return PostController;
}());
exports.PostController = PostController;
