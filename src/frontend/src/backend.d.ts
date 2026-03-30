import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface StaffMember {
    name: string;
    role: string;
    avatar: string;
}
export interface RuleCategory {
    category: string;
    rules: Array<string>;
}
export interface Step {
    description: string;
    stepOrder: bigint;
}
export interface UserProfile {
    name: string;
}
export interface ServerInfo {
    ip: string;
    name: string;
    description: string;
    discord: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addRuleCategory(category: string, rules: Array<string>): Promise<void>;
    addStaffMember(name: string, role: string, avatar: string): Promise<void>;
    addStep(stepOrder: bigint, description: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getRuleCategories(): Promise<Array<RuleCategory>>;
    getServerInfo(): Promise<Array<ServerInfo>>;
    getStaffMembers(): Promise<Array<StaffMember>>;
    getSteps(): Promise<Array<Step>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    removeRuleCategory(category: string): Promise<void>;
    removeStaffMember(name: string): Promise<void>;
    removeStep(stepOrder: bigint): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateServerInfo(name: string, ip: string, description: string, discord: string): Promise<void>;
}
