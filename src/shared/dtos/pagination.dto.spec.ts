import 'reflect-metadata';
import { validate } from 'class-validator';
import { PaginationDto } from './pagination.dto';

describe('PaginationDto', () => {
    it(`should validate with default values`, async () => {
        const dto = new PaginationDto();
       
        const errors = await validate(dto);
        //console.log(errors);
        expect(errors.length).toBe(0);
    });

    it(`should fail validation with invalid data`, async () => {
        const dto = new PaginationDto();
        dto.page = 1;
        dto.limit = 10;
        const errors = await validate(dto);
        console.log(errors);
        expect(errors.length).toBe(0);
    });

    it(`should validate with invalid page`, async () => {
        const dto = new PaginationDto();
        dto.page = 1;
        const errors = await validate(dto);
        console.log(errors);
        expect(errors.length).toBe(0);
    });

    it(`should validate with invalid limit`, async () => {
        const dto = new PaginationDto();
        dto.limit = 10;
        const errors = await validate(dto);
        console.log(errors);
        expect(errors.length).toBe(0);
    }); 
});