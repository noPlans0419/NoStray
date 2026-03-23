// 宠物状态枚举
export type PetStatus =
    | 'wandering'   // 流浪待领养
    | 'adopted'            // 已领养
    | 'fostering'          // 寄养中，救助组织或医院
    | 'unavailable'        // 不可领养，重病或离世

// 发布理由枚举（初次创建时使用）
export type PublishReason =
    | 'newborn'    // 新生待领养
    | 'stray'      // 流浪待领养
    | 'fostering'  // 寄养待领养（来自组织）
    | 'rehome';    // 原主人换领养

// 宠物完整信息
export interface Pet {
    id: number;                  // 8位随机数，唯一ID
    photoUrl: string;            // 宠物照片URL，必填
    inChargeId: number;          // 负责人用户ID
    description: string;         // 宠物经历/描述（长文本），必填
    status: PetStatus;           // 当前状态
    createdAt?: string;

    // 以下为可选信息
    name?: string;
    breed?: string;
    age?: string;                //表单提供year/month/day单位选择，前面填入数字，以便记录，后端根据输入的时间，比如1year，调用工具读取当前日期，减去输入时间，比如1year则在当前日期减去1年，将得到的日期作传入数据库保存
    gender?: 'male' | 'female';
}

//前端(用户)需要提交的字段
export interface CreatePetDto {
    photoUrl: string;
    description: string;
    name?: string;
    breed?: string;
    age?: string;
    gender?: 'male' | 'female';
}

export interface PetApiResponse {
    id: number;
    contact: string;
    image_url: string;
    created_at: string;
    name?: string;
    breed?: string;
    age?: number;
    gender?: string;
    description?: string;
}

export interface CreatePetApiDto {
    contact: string;
    image_url: string;
    name?: string;
    breed?: string;
    age?: number;
    gender?: string;
    description?: string;
}
