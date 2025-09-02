import { HttpException, HttpService, HttpStatus, Injectable } from "@nestjs/common"
import { UserRepository } from "../database/repositories/userRepository.service"
import { PaginationResponseDto } from "./dto/response-pagination.dto"

@Injectable()
export class SharedService {

    constructor(
        private readonly httpService: HttpService,
        private readonly userRepository: UserRepository,

    ) { }

    toArray(data: Object): Array<Object> {
        let keys = Object.keys(data)
        let res = []

        for (let item of keys) {
            data[item].id = item
            res.push(data[item])
        }
        return res
    }

    async updateObject(object, request) {
        Object.keys(object).map(key => {
            if (request[key] || request[key] == 0) {
                if (request[key] !== '') {
                    object[key] = request[key];
                }
            }
        });
        
        return object;
        
    }

    async sendNotification(request, userData?) {
        // let userInfo: any = jwt.decode(bearer.substring(7))
        let title = request.title
        let user_to = request.user_to
        let user = userData ? userData : await this.userRepository.findById(user_to)
        // if (!user) throw new HttpException('User not found', HttpStatus.NOT_FOUND)
        // if (!user.device_token) throw new HttpException('User device token not found', HttpStatus.NOT_FOUND)
        if (!user) return 'User not found'
        if (!user.device_token) return 'User device token not found'
        const requestConfig = {
            headers: {
                'Content-Type': 'application/json',
            }
        }
        const body = {
            "to": user.device_token,
            "title": title,
            "body": request.message.substring(0, 100),
            "sound": "default"
        }
        await this.httpService.post(`https://exp.host/--/api/v2/push/send`, body, requestConfig).toPromise().then(async (v) => console.log(true)).catch((err) => console.log(false))
        return true
    }

  async formatPagination<T = any>(
    page: string,
    per_page: string,
    data: T[],
    repository: any,
    filters: {
      filtersQueries: string[],
      filtersValues: object,
      joinString?: string
    } = { filtersQueries: [], filtersValues: {}, joinString: ' AND ' },
    substract_from_total: number = 0,
    relations: {name: string, abreviation: string}[] = []
  ): Promise<PaginationResponseDto<T[]>> {

    let pPage = parseInt(page);
    let pPerPage = parseInt(per_page);

    const total_elements_query = await repository
      .createQueryBuilder('t');

      relations.forEach(relation => {
        total_elements_query.leftJoinAndSelect(`t.${relation.name}`, relation.abreviation)
      })

      const total_elements_query_result = await total_elements_query
      .where( filters.filtersQueries.join(' AND '), filters.filtersValues )
      .getCount();
    const total_elements = total_elements_query_result - substract_from_total;

    const total_pages = Math.ceil(total_elements / pPerPage);
    const next_page = pPage < total_pages ? pPage + 1 : null;
    const previous_page = pPage > 1 ? pPage - 1 : null;

    return {
      data: data,
      meta: {
        current_page: pPage,
        per_page: pPerPage,
        total_pages: total_pages,
        total_elements: total_elements,
        next_page: next_page,
        previous_page: previous_page
      }
    };
  }

}


