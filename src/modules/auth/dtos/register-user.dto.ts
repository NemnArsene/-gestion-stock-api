import { IsEmail, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
// import { Company } from "@la-pasta-module/companies";
import { i18nValidationMessage } from "nestjs-i18n";
import { UserRole } from "../../../common/enums";

export class RegisterUserDto {
    @ApiProperty({ type: String })
    @IsEmail({}, { message: i18nValidationMessage('validation.INVALID_EMAIL') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.NOT_EMPTY') })
    email: string;

    @ApiProperty({ type: String })
    @IsNumber({}, { message: i18nValidationMessage('validation.BAD_PHONE') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.NOT_EMPTY') })
    tel: number;

    @ApiProperty({ type: String })
    @IsString()
    @IsNotEmpty()
    phone: number;

    @ApiProperty({ type: String })
    @IsString({ message: i18nValidationMessage('validation.INVALID_STRING') })
    @IsNotEmpty({ message: i18nValidationMessage('validation.NOT_EMPTY') })
    password: string;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    firstName: string;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    lastName: string;

    // @ApiPropertyOptional()
    // @IsOptional()
    // associatedCompanies: Partial<Company[]>

    @IsOptional()
    profilePicture: string;

    @ApiProperty()
    @IsOptional()
    address: Address;

    @ApiProperty({ type: Number })
    @IsNotEmpty({ message: i18nValidationMessage('validation.NOT_EMPTY') })
    category: number;

    @ApiProperty({ type: Number })
    @IsOptional({ message: i18nValidationMessage('validation.NOT_EMPTY') })
    employeeType: number;

    @ApiPropertyOptional({ enum: UserRole })
    @IsOptional()
    roles: UserRole[];

    // Propriété compatible avec CreateUserDto
    @ApiProperty({ enum: UserRole })
    @IsNotEmpty()
    role: UserRole;

    @ApiPropertyOptional({ type: [String] })
    @IsOptional()
    authorizations: string[];

    @ApiPropertyOptional({ type: Number })
    @IsOptional()
    create_at?: number;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    update_at?: number;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    afrilandKey?: string;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    cni?: string;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    nui?: string;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    isRetired?: boolean;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    direction?: string;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    service?: string;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    position: string;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    matricule: string;

    @ApiPropertyOptional({ type: Boolean })
    @IsOptional()
    isCordoRH?: boolean;

    @ApiPropertyOptional({ type: Boolean })
    @IsOptional()
    isDRH?: boolean;

    @ApiPropertyOptional({ type: Number })
    @IsOptional()
    capacityTonnage: number;

    @ApiPropertyOptional({ type: Number })
    @IsOptional()
    capacityTonnageYear: number;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    socialReason: string;

    @ApiPropertyOptional({ type: String })
    @IsOptional()
    profession: string;

    @ApiPropertyOptional()
    @IsOptional()
    points: Point;

    @ApiPropertyOptional()
    @IsOptional()
    store: { _id: string, label: string };

    // company?: Company;
}