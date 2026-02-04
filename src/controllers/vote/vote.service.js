"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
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
exports.VoteService = void 0;
var common_1 = require("@nestjs/common");
var vote_response_dto_1 = require("./dto/vote-response.dto");
var class_transformer_1 = require("class-transformer");
var VoteService = /** @class */ (function () {
    function VoteService(voteRepository, postRepository) {
        this.voteRepository = voteRepository;
        this.postRepository = postRepository;
        this.logger = new common_1.Logger(VoteService_1.name);
    }
    VoteService_1 = VoteService;
    VoteService.prototype.logInfo = function (method, message, data) {
        this.logger.log("[".concat(method, "] ").concat(message), data);
    };
    VoteService.prototype.logError = function (method, message, error, data) {
        this.logger.error("[".concat(method, "] ").concat(message), error.stack, data);
    };
    VoteService.prototype.create = function (voteData) {
        return __awaiter(this, void 0, void 0, function () {
            var post, voteOfUserInPost, vote, error_1;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('create', 'Creating new vote', voteData);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 5, , 6]);
                        return [4 /*yield*/, this.postRepository.getById(voteData.post_id)];
                    case 2:
                        post = _a.sent();
                        if (!post) {
                            throw new common_1.NotFoundException("Post with ID ".concat(voteData.post_id, " not found"));
                        }
                        return [4 /*yield*/, this.voteRepository.getUserVoteForPost(voteData.user_id, voteData.post_id)];
                    case 3:
                        voteOfUserInPost = _a.sent();
                        if (voteOfUserInPost) {
                            throw new common_1.ForbiddenException("User already voted in this post");
                        }
                        return [4 /*yield*/, this.voteRepository.create(voteData)];
                    case 4:
                        vote = _a.sent();
                        this.logInfo('create', 'Vote created successfully', { voteId: vote.id });
                        return [2 /*return*/, this.toResponseDto(vote)];
                    case 5:
                        error_1 = _a.sent();
                        this.logError('create', 'Error creating vote', error_1, voteData);
                        throw error_1;
                    case 6: return [2 /*return*/];
                }
            });
        });
    };
    VoteService.prototype.getAll = function () {
        return __awaiter(this, void 0, void 0, function () {
            var votes, error_2;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getAll', 'Fetching all votes');
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.voteRepository.getAll()];
                    case 2:
                        votes = _a.sent();
                        this.logInfo('getAll', "Fetched ".concat(votes.length, " votes"));
                        return [2 /*return*/, votes.map(function (vote) { return _this.toResponseDto(vote); })];
                    case 3:
                        error_2 = _a.sent();
                        this.logError('getAll', 'Error fetching all votes', error_2);
                        throw error_2;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    VoteService.prototype.getById = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var vote, error_3;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getById', "Fetching vote with id ".concat(id));
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.voteRepository.getById(id)];
                    case 2:
                        vote = _a.sent();
                        if (!vote) {
                            throw new common_1.NotFoundException("Vote with ID ".concat(id, " not found"));
                        }
                        this.logInfo('getById', "Vote found", { voteId: id });
                        return [2 /*return*/, this.toResponseDto(vote)];
                    case 3:
                        error_3 = _a.sent();
                        this.logError('getById', "Error fetching vote with id ".concat(id), error_3);
                        throw error_3;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    VoteService.prototype.update = function (id, voteData) {
        return __awaiter(this, void 0, void 0, function () {
            var actualVote, vote, error_4;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('update', "Updating vote with id ".concat(id), voteData);
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, this.getById(id)];
                    case 2:
                        actualVote = _a.sent();
                        voteData.post_id = actualVote.post.id;
                        return [4 /*yield*/, this.voteRepository.update(id, voteData)];
                    case 3:
                        vote = _a.sent();
                        this.logInfo('update', "Vote updated successfully", { voteId: id });
                        return [2 /*return*/, this.toResponseDto(vote)];
                    case 4:
                        error_4 = _a.sent();
                        this.logError('update', "Error updating vote with id ".concat(id), error_4, voteData);
                        throw error_4;
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    VoteService.prototype["delete"] = function (id) {
        return __awaiter(this, void 0, void 0, function () {
            var error_5;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('delete', "Deleting vote with id ".concat(id));
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, this.getById(id)];
                    case 2:
                        _a.sent();
                        return [4 /*yield*/, this.voteRepository["delete"](id)];
                    case 3:
                        _a.sent();
                        this.logInfo('delete', "Vote deleted successfully", { voteId: id });
                        return [3 /*break*/, 5];
                    case 4:
                        error_5 = _a.sent();
                        this.logError('delete', "Error deleting vote with id ".concat(id), error_5);
                        throw error_5;
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    VoteService.prototype.getVotesByPostId = function (postId) {
        return __awaiter(this, void 0, void 0, function () {
            var post, votes, error_6;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getVotesByPostId', "Fetching votes for post with id ".concat(postId));
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 4, , 5]);
                        return [4 /*yield*/, this.postRepository.getById(postId)];
                    case 2:
                        post = _a.sent();
                        if (!post) {
                            throw new common_1.NotFoundException("Post with ID ".concat(postId, " not found"));
                        }
                        return [4 /*yield*/, this.voteRepository.getVotesByPostId(postId)];
                    case 3:
                        votes = _a.sent();
                        this.logInfo('getVotesByPostId', "Fetched ".concat(votes.length, " votes for post ").concat(postId));
                        return [2 /*return*/, votes.map(function (vote) { return _this.toResponseDto(vote); })];
                    case 4:
                        error_6 = _a.sent();
                        this.logError('getVotesByPostId', "Error fetching votes for post with id ".concat(postId), error_6);
                        throw error_6;
                    case 5: return [2 /*return*/];
                }
            });
        });
    };
    VoteService.prototype.getVotesByUserId = function (userId) {
        return __awaiter(this, void 0, void 0, function () {
            var votes, error_7;
            var _this = this;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getVotesByUserId', "Fetching votes for user with id ".concat(userId));
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.voteRepository.getVotesByUserId(userId)];
                    case 2:
                        votes = _a.sent();
                        this.logInfo('getVotesByUserId', "Fetched ".concat(votes.length, " votes for user ").concat(userId));
                        return [2 /*return*/, votes.map(function (vote) { return _this.toResponseDto(vote); })];
                    case 3:
                        error_7 = _a.sent();
                        this.logError('getVotesByUserId', "Error fetching votes for user with id ".concat(userId), error_7);
                        throw error_7;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    VoteService.prototype.getUserVoteForPost = function (userId, postId) {
        return __awaiter(this, void 0, void 0, function () {
            var vote, error_8;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logInfo('getUserVoteForPost', "Fetching vote for user ".concat(userId, " on post ").concat(postId));
                        _a.label = 1;
                    case 1:
                        _a.trys.push([1, 3, , 4]);
                        return [4 /*yield*/, this.voteRepository.getUserVoteForPost(userId, postId)];
                    case 2:
                        vote = _a.sent();
                        if (vote) {
                            this.logInfo('getUserVoteForPost', "Vote found for user ".concat(userId, " on post ").concat(postId));
                        }
                        else {
                            this.logInfo('getUserVoteForPost', "No vote found for user ".concat(userId, " on post ").concat(postId));
                        }
                        return [2 /*return*/, vote ? this.toResponseDto(vote) : undefined];
                    case 3:
                        error_8 = _a.sent();
                        this.logError('getUserVoteForPost', "Error fetching vote for user ".concat(userId, " on post ").concat(postId), error_8);
                        throw error_8;
                    case 4: return [2 /*return*/];
                }
            });
        });
    };
    VoteService.prototype.toResponseDto = function (vote) {
        return (0, class_transformer_1.plainToClass)(vote_response_dto_1.VoteResponseDto, vote, { excludeExtraneousValues: true });
    };
    var VoteService_1;
    VoteService = VoteService_1 = __decorate([
        (0, common_1.Injectable)()
    ], VoteService);
    return VoteService;
}());
exports.VoteService = VoteService;
