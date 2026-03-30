import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  public type UserProfile = {
    name : Text;
  };

  public type RuleCategory = {
    category : Text;
    rules : [Text];
  };

  public type StaffMember = {
    name : Text;
    role : Text;
    avatar : Text; // initials or image link
  };

  public type Step = {
    stepOrder : Nat;
    description : Text;
  };

  public type ServerInfo = {
    name : Text;
    ip : Text;
    description : Text;
    discord : Text;
  };

  module StaffMember {
    public func compare(staff1 : StaffMember, staff2 : StaffMember) : Order.Order {
      Text.compare(staff1.name, staff2.name);
    };
  };

  module RuleCategory {
    public func compareByCategory(category1 : RuleCategory, category2 : RuleCategory) : Order.Order {
      Text.compare(category1.category, category2.category);
    };
  };

  module Step {
    public func compare(stepCount1 : Step, stepCount2 : Step) : Order.Order {
      if (stepCount1.stepOrder < stepCount2.stepOrder) #less else if (stepCount1.stepOrder > stepCount2.stepOrder) {
        #greater;
      } else { #equal };
    };
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let ruleCategories = Map.empty<Text, RuleCategory>();
  let staffMembers = Map.empty<Text, StaffMember>();
  let steps = Map.empty<Nat, Step>();
  let serverInfo = Map.empty<Text, ServerInfo>();

  // User profile functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Public read access functions
  public query ({ caller }) func getServerInfo() : async [ServerInfo] {
    serverInfo.values().toArray();
  };

  public query ({ caller }) func getRuleCategories() : async [RuleCategory] {
    ruleCategories.values().toArray().sort(RuleCategory.compareByCategory);
  };

  public query ({ caller }) func getStaffMembers() : async [StaffMember] {
    staffMembers.values().toArray().sort();
  };

  public query ({ caller }) func getSteps() : async [Step] {
    steps.values().toArray().sort();
  };

  // Admin-only write functions
  public shared ({ caller }) func updateServerInfo(
    name : Text,
    ip : Text,
    description : Text,
    discord : Text,
  ) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update server info");
    };
    let info : ServerInfo = {
      name;
      ip;
      description;
      discord;
    };
    serverInfo.add(name, info);
  };

  public shared ({ caller }) func addRuleCategory(category : Text, rules : [Text]) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add rule categories");
    };
    let cat : RuleCategory = {
      category;
      rules;
    };
    ruleCategories.add(category, cat);
  };

  public shared ({ caller }) func addStaffMember(name : Text, role : Text, avatar : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add staff members");
    };
    let member : StaffMember = {
      name;
      role;
      avatar;
    };
    staffMembers.add(name, member);
  };

  public shared ({ caller }) func addStep(stepOrder : Nat, description : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can add steps");
    };
    let step : Step = {
      stepOrder;
      description;
    };
    steps.add(stepOrder, step);
  };

  public shared ({ caller }) func removeRuleCategory(category : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can remove rule categories");
    };
    ruleCategories.remove(category);
  };

  public shared ({ caller }) func removeStaffMember(name : Text) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can remove staff members");
    };
    staffMembers.remove(name);
  };

  public shared ({ caller }) func removeStep(stepOrder : Nat) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can remove steps");
    };
    steps.remove(stepOrder);
  };
};
