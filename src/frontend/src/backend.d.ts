import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SizeChart {
    id: string;
    garmentType: string;
    sizes: Array<Size>;
}
export interface SizeRecommendation {
    matchSummary: Array<[string, string]>;
    recommendedSize: string;
    confidence: bigint;
}
export interface Size {
    height: SizeRange;
    bustOrChest: SizeRange;
    garmentSpecific: Array<[string, SizeRange]>;
    hips: SizeRange;
    name: string;
    inseam: SizeRange;
    waist: SizeRange;
}
export interface MeasurementProfile {
    height: bigint;
    bustOrChest: bigint;
    garmentSpecific: Array<[string, bigint]>;
    hips: bigint;
    inseam: bigint;
    waist: bigint;
}
export interface SizeRange {
    max: bigint;
    min: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createSizeChart(id: string, garmentType: string, sizes: Array<Size>): Promise<void>;
    deleteSizeChart(id: string): Promise<void>;
    getAllSizeCharts(): Promise<Array<SizeChart>>;
    getCallerMeasurementProfile(): Promise<MeasurementProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getSizeChart(id: string): Promise<SizeChart | null>;
    isCallerAdmin(): Promise<boolean>;
    recommendSize(sizeChartId: string): Promise<SizeRecommendation>;
    saveCallerMeasurementProfile(profile: MeasurementProfile): Promise<void>;
    updateSizeChart(id: string, garmentType: string, sizes: Array<Size>): Promise<void>;
}
