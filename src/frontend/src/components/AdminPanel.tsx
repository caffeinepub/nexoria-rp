import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Plus, Save, Settings, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useAddRuleCategory,
  useAddStaffMember,
  useAddStep,
  useIsAdmin,
  useRemoveRuleCategory,
  useRemoveStaffMember,
  useRemoveStep,
  useRuleCategories,
  useServerInfo,
  useStaffMembers,
  useSteps,
  useUpdateServerInfo,
} from "../hooks/useQueries";

export default function AdminPanel() {
  const { data: isAdmin } = useIsAdmin();
  const [open, setOpen] = useState(false);

  if (!isAdmin) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            size="icon"
            className="h-12 w-12 rounded-full bg-primary text-primary-foreground glow-primary shadow-lg"
            data-ocid="admin.open_modal_button"
          >
            <Settings className="h-5 w-5" />
          </Button>
        </DialogTrigger>
        <DialogContent
          className="bg-card border-border max-w-2xl max-h-[90vh] overflow-y-auto"
          data-ocid="admin.dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display text-xl gradient-text">
              Admin Panel
            </DialogTitle>
          </DialogHeader>
          <AdminTabs />
        </DialogContent>
      </Dialog>
    </div>
  );
}

function AdminTabs() {
  return (
    <Tabs defaultValue="server">
      <TabsList className="w-full bg-background border border-border">
        <TabsTrigger
          value="server"
          className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          data-ocid="admin.tab"
        >
          Server
        </TabsTrigger>
        <TabsTrigger
          value="rules"
          className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          data-ocid="admin.tab"
        >
          Rules
        </TabsTrigger>
        <TabsTrigger
          value="staff"
          className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          data-ocid="admin.tab"
        >
          Staff
        </TabsTrigger>
        <TabsTrigger
          value="steps"
          className="flex-1 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
          data-ocid="admin.tab"
        >
          Steps
        </TabsTrigger>
      </TabsList>
      <TabsContent value="server">
        <ServerInfoAdmin />
      </TabsContent>
      <TabsContent value="rules">
        <RulesAdmin />
      </TabsContent>
      <TabsContent value="staff">
        <StaffAdmin />
      </TabsContent>
      <TabsContent value="steps">
        <StepsAdmin />
      </TabsContent>
    </Tabs>
  );
}

function ServerInfoAdmin() {
  const { data: serverInfo } = useServerInfo();
  const updateInfo = useUpdateServerInfo();
  const info = serverInfo?.[0];

  const [form, setForm] = useState({
    name: info?.name ?? "",
    ip: info?.ip ?? "",
    description: info?.description ?? "",
    discord: info?.discord ?? "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateInfo.mutateAsync(form);
      toast.success("Server info updated!");
    } catch {
      toast.error("Failed to update server info");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
      <div>
        <Label>Server Name</Label>
        <Input
          className="mt-1 bg-background border-border"
          value={form.name}
          onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
          data-ocid="admin.input"
        />
      </div>
      <div>
        <Label>Server IP</Label>
        <Input
          className="mt-1 bg-background border-border"
          value={form.ip}
          onChange={(e) => setForm((p) => ({ ...p, ip: e.target.value }))}
          data-ocid="admin.input"
        />
      </div>
      <div>
        <Label>Description</Label>
        <Textarea
          className="mt-1 bg-background border-border"
          value={form.description}
          onChange={(e) =>
            setForm((p) => ({ ...p, description: e.target.value }))
          }
          rows={3}
          data-ocid="admin.textarea"
        />
      </div>
      <div>
        <Label>Discord URL</Label>
        <Input
          className="mt-1 bg-background border-border"
          value={form.discord}
          onChange={(e) => setForm((p) => ({ ...p, discord: e.target.value }))}
          data-ocid="admin.input"
        />
      </div>
      <Button
        type="submit"
        disabled={updateInfo.isPending}
        className="bg-primary text-primary-foreground"
        data-ocid="admin.submit_button"
      >
        {updateInfo.isPending ? (
          <Loader2 className="h-4 w-4 mr-2 animate-spin" />
        ) : (
          <Save className="h-4 w-4 mr-2" />
        )}
        Save Changes
      </Button>
    </form>
  );
}

function RulesAdmin() {
  const { data: categories } = useRuleCategories();
  const addCategory = useAddRuleCategory();
  const removeCategory = useRemoveRuleCategory();
  const [catName, setCatName] = useState("");
  const [rulesText, setRulesText] = useState("");

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;
    const rules = rulesText
      .split("\n")
      .map((r) => r.trim())
      .filter(Boolean);
    try {
      await addCategory.mutateAsync({ category: catName, rules });
      toast.success("Rule category added!");
      setCatName("");
      setRulesText("");
    } catch {
      toast.error("Failed to add category");
    }
  };

  return (
    <div className="mt-4 space-y-4">
      <div className="space-y-2">
        {(categories ?? []).map((cat, i) => (
          <div
            key={cat.category}
            className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
            data-ocid={`admin.item.${i + 1}`}
          >
            <div>
              <p className="font-medium text-foreground">{cat.category}</p>
              <p className="text-xs text-muted-foreground">
                {cat.rules.length} rules
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                removeCategory
                  .mutateAsync(cat.category)
                  .then(() => toast.success("Removed!"))
                  .catch(() => toast.error("Failed"))
              }
              className="text-destructive hover:text-destructive"
              data-ocid={`admin.delete_button.${i + 1}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
      <form
        onSubmit={handleAdd}
        className="space-y-3 border-t border-border pt-4"
      >
        <Label>New Category Name</Label>
        <Input
          className="bg-background border-border"
          value={catName}
          onChange={(e) => setCatName(e.target.value)}
          placeholder="e.g. Combat Rules"
          data-ocid="admin.input"
        />
        <Label>Rules (one per line)</Label>
        <Textarea
          className="bg-background border-border"
          value={rulesText}
          onChange={(e) => setRulesText(e.target.value)}
          rows={4}
          placeholder="Rule 1&#10;Rule 2"
          data-ocid="admin.textarea"
        />
        <Button
          type="submit"
          disabled={addCategory.isPending}
          className="bg-primary text-primary-foreground"
          data-ocid="admin.submit_button"
        >
          {addCategory.isPending ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Plus className="h-4 w-4 mr-2" />
          )}
          Add Category
        </Button>
      </form>
    </div>
  );
}

function StaffAdmin() {
  const { data: staff } = useStaffMembers();
  const addMember = useAddStaffMember();
  const removeMember = useRemoveStaffMember();
  const [form, setForm] = useState({ name: "", role: "", avatar: "" });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    try {
      await addMember.mutateAsync(form);
      toast.success("Staff member added!");
      setForm({ name: "", role: "", avatar: "" });
    } catch {
      toast.error("Failed to add staff member");
    }
  };

  return (
    <div className="mt-4 space-y-4">
      <div className="space-y-2">
        {(staff ?? []).map((member, i) => (
          <div
            key={member.name}
            className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
            data-ocid={`admin.item.${i + 1}`}
          >
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">
                {member.avatar || member.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <p className="font-medium text-foreground">{member.name}</p>
                <Badge variant="outline" className="text-xs">
                  {member.role}
                </Badge>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                removeMember
                  .mutateAsync(member.name)
                  .then(() => toast.success("Removed!"))
                  .catch(() => toast.error("Failed"))
              }
              className="text-destructive hover:text-destructive"
              data-ocid={`admin.delete_button.${i + 1}`}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
      <form
        onSubmit={handleAdd}
        className="space-y-3 border-t border-border pt-4"
      >
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label>Name</Label>
            <Input
              className="mt-1 bg-background border-border"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Username"
              data-ocid="admin.input"
            />
          </div>
          <div>
            <Label>Role</Label>
            <Input
              className="mt-1 bg-background border-border"
              value={form.role}
              onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}
              placeholder="Admin"
              data-ocid="admin.input"
            />
          </div>
        </div>
        <div>
          <Label>Avatar Initials</Label>
          <Input
            className="mt-1 bg-background border-border"
            value={form.avatar}
            onChange={(e) => setForm((p) => ({ ...p, avatar: e.target.value }))}
            placeholder="AB"
            maxLength={3}
            data-ocid="admin.input"
          />
        </div>
        <Button
          type="submit"
          disabled={addMember.isPending}
          className="bg-primary text-primary-foreground"
          data-ocid="admin.submit_button"
        >
          {addMember.isPending ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Plus className="h-4 w-4 mr-2" />
          )}
          Add Staff Member
        </Button>
      </form>
    </div>
  );
}

function StepsAdmin() {
  const { data: steps } = useSteps();
  const addStep = useAddStep();
  const removeStep = useRemoveStep();
  const [desc, setDesc] = useState("");

  const nextOrder = BigInt((steps?.length ?? 0) + 1);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!desc.trim()) return;
    try {
      await addStep.mutateAsync({ stepOrder: nextOrder, description: desc });
      toast.success("Step added!");
      setDesc("");
    } catch {
      toast.error("Failed to add step");
    }
  };

  return (
    <div className="mt-4 space-y-4">
      <div className="space-y-2">
        {(steps ?? []).map((step, i) => (
          <div
            key={String(step.stepOrder)}
            className="flex items-center justify-between p-3 bg-background rounded-lg border border-border"
            data-ocid={`admin.item.${i + 1}`}
          >
            <div className="flex items-center gap-3">
              <span className="h-7 w-7 rounded-full bg-primary/20 text-primary font-bold text-sm flex items-center justify-center">
                {Number(step.stepOrder)}
              </span>
              <p className="text-sm text-foreground">{step.description}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() =>
                removeStep
                  .mutateAsync(step.stepOrder)
                  .then(() => toast.success("Removed!"))
                  .catch(() => toast.error("Failed"))
              }
              className="text-destructive hover:text-destructive"
              data-ocid={`admin.delete_button.${i + 1}`}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
      <form
        onSubmit={handleAdd}
        className="space-y-3 border-t border-border pt-4"
      >
        <Label>New Step Description</Label>
        <Textarea
          className="bg-background border-border"
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          rows={2}
          placeholder="Describe this step..."
          data-ocid="admin.textarea"
        />
        <Button
          type="submit"
          disabled={addStep.isPending}
          className="bg-primary text-primary-foreground"
          data-ocid="admin.submit_button"
        >
          {addStep.isPending ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Plus className="h-4 w-4 mr-2" />
          )}
          Add Step
        </Button>
      </form>
    </div>
  );
}
