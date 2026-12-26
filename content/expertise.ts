import type { RoleId } from "./profile.ts";
import type { DiagramSpec } from "./projects.ts";

/** `roles` = positions where the resume documents the skill. "core" = on the resume, not tied to one role. "working" = working knowledge, not claimed as production work. */
export type Skill = { name: string; roles: RoleId[] | "core" | "working" };

export type Expertise = {
  id: string;
  title: string;
  icon: string;
  hue: string;
  lead: string;
  points: { title: string; text: string }[];
  skills: Skill[];
  diagram?: DiagramSpec & { caption: string };
  code?: { title: string; lang: "csharp" | "sql" | "tsx" | "json"; body: string }[];
  projects: string[];
};

export const expertise: Expertise[] = [
  {
    id: "backend",
    title: "Backend engineering",
    icon: "Server",
    hue: "violet",
    lead: "Web APIs and services in C# and .NET, structured so the business rules stay readable as the system grows.",
    points: [
      { title: "Thin endpoints", text: "Controllers translate HTTP and nothing else. Rules live in handlers that can be tested without a web server." },
      { title: "Dependencies point inward", text: "The domain knows nothing about EF Core or Azure. Infrastructure implements interfaces the application defines." },
      { title: "Read and write paths differ", text: "Writes load tracked entities. Reads project straight to DTOs with AsNoTracking, which avoids loading columns nobody asked for." },
    ],
    skills: [
      { name: "C# / .NET", roles: ["maxis", "experis", "borderless", "infovision"] },
      { name: "REST / Web APIs", roles: ["maxis", "experis", "borderless", "infovision"] },
      { name: "ASP.NET MVC", roles: ["maxis", "borderless"] },
      { name: "Microservices", roles: ["borderless"] },
      { name: "Node.js", roles: ["borderless"] },
      { name: "EF Core and LINQ", roles: "core" },
      { name: ".NET 8/10", roles: "working" },
      { name: "Clean Architecture", roles: "working" },
      { name: "Dependency injection", roles: "working" },
      { name: "Repository / Unit of Work", roles: "working" },
    ],
    code: [
      { title: "Domain", lang: "csharp", body: `// No framework references. The rule lives with the data it protects.
public sealed class Order
{
    private readonly List<OrderLine> _lines = [];
    public Guid Id { get; } = Guid.NewGuid();
    public OrderStatus Status { get; private set; } = OrderStatus.Draft;
    public IReadOnlyList<OrderLine> Lines => _lines;

    public void Submit()
    {
        if (_lines.Count == 0)
            throw new DomainException("An order needs at least one line.");

        Status = OrderStatus.Submitted;
    }
}` },
      { title: "Application", lang: "csharp", body: `// Depends on interfaces it owns, supplied by dependency injection.
public sealed class SubmitOrderHandler(
    IOrderRepository orders,
    IUnitOfWork unitOfWork)
{
    public async Task<Result> Handle(Guid orderId, CancellationToken ct)
    {
        var order = await orders.FindAsync(orderId, ct);
        if (order is null) return Result.NotFound();

        order.Submit();
        await unitOfWork.SaveChangesAsync(ct);
        return Result.Success();
    }
}` },
      { title: "Infrastructure", lang: "csharp", body: `// EF Core stays behind the interface.
public sealed class OrderRepository(ShopDbContext db) : IOrderRepository
{
    public Task<Order?> FindAsync(Guid id, CancellationToken ct) =>
        db.Orders
          .Include(o => o.Lines)
          .SingleOrDefaultAsync(o => o.Id == id, ct);
}` },
      { title: "API", lang: "csharp", body: `// The endpoint only maps HTTP to the use case and back.
builder.Services.AddScoped<IOrderRepository, OrderRepository>();
builder.Services.AddScoped<SubmitOrderHandler>();

app.MapPost("/orders/{id:guid}/submit",
    async (Guid id, SubmitOrderHandler handler, CancellationToken ct) =>
    {
        var result = await handler.Handle(id, ct);
        return result.IsSuccess ? Results.NoContent() : Results.NotFound();
    });` },
    ],
    projects: ["survey-marketplace", "real-estate-platform"],
  },
  {
    id: "frontend",
    title: "Frontend engineering",
    icon: "AppWindow",
    hue: "blue",
    lead: "Component-based interfaces in React and Angular that stay responsive when the data behind them does not.",
    points: [
      { title: "State lives close to its use", text: "Local first, lifted when shared, global only when it truly is. Most re-render problems are state placement problems." },
      { title: "Hooks carry behaviour", text: "Fetching, debouncing and cancellation move into small hooks, so components read as markup." },
      { title: "Measure, then memoize", text: "Profile before adding useMemo. Fewer requests and smaller lists usually win more than caching renders." },
    ],
    skills: [
      { name: "React", roles: ["infovision"] },
      { name: "Angular", roles: ["borderless"] },
      { name: "JavaScript", roles: ["experis", "borderless", "infovision"] },
      { name: "Bootstrap", roles: ["experis"] },
      { name: "TypeScript", roles: "core" },
      { name: "HTML5 and CSS3", roles: "core" },
      { name: "jQuery and Kendo UI", roles: "core" },
      { name: "State management", roles: "working" },
    ],
    code: [
      { title: "useDebouncedValue.ts", lang: "tsx", body: `// The hook running in the demo above.
export function useDebouncedValue<T>(value: T, delay: number): T {
  const [settled, setSettled] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return settled;
}` },
      { title: "useSearch.ts", lang: "tsx", body: `// Cancels the stale request, so a slow early
// response can never overwrite a newer one.
export function useSearch(term: string) {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(\`/api/items?q=\${encodeURIComponent(term)}\`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then(setItems)
      .catch((err) => {
        if (err.name !== "AbortError") throw err;
      });
    return () => controller.abort();
  }, [term]);

  return items;
}` },
    ],
    projects: ["real-estate-platform", "survey-marketplace"],
  },
  {
    id: "azure",
    title: "Azure cloud engineering",
    icon: "Cloud",
    hue: "sky",
    lead: "Serverless processing on Azure, with enough telemetry to answer the only question that matters in an incident: where did the time go?",
    points: [
      { title: "Functions for bursty work", text: "Event and queue triggers scale with demand and cost little when idle. Long-running or latency-critical paths belong elsewhere." },
      { title: "One operation ID, end to end", text: "Correlating the API call, the function and the dependency turns five log searches into one trace." },
      { title: "Secrets stay in Key Vault", text: "Services read them through managed identity, so no connection string sits in source control." },
    ],
    skills: [
      { name: "Azure Functions / serverless", roles: ["borderless"] },
      { name: "Docker and Kubernetes", roles: ["borderless"] },
      { name: "App Services", roles: "core" },
      { name: "Key Vault", roles: "core" },
      { name: "Azure DevOps", roles: "core" },
      { name: "Application Insights", roles: "working" },
      { name: "Azure Monitor", roles: "working" },
      { name: "Distributed tracing", roles: "working" },
      { name: "CI/CD pipelines", roles: "working" },
    ],
    diagram: {
      caption: "A serverless processing path with shared telemetry",
      height: 300,
      nodes: [
        { id: "app", label: "App Service", sub: "API", x: 90, y: 90, note: "Accepts the request, writes a message and returns quickly instead of doing slow work inline." },
        { id: "q", label: "Queue", sub: "Buffer", x: 290, y: 90, note: "Absorbs spikes. If processing slows, messages wait rather than requests failing." },
        { id: "fn", label: "Azure Function", sub: "Queue trigger", x: 490, y: 90, note: "Scales out with queue depth and retries failed messages automatically." },
        { id: "db", label: "Cosmos DB", sub: "Storage", x: 700, y: 90, note: "Partition key choice decides whether load spreads evenly or lands on one hot partition." },
        { id: "kv", label: "Key Vault", sub: "Secrets", x: 190, y: 230, note: "Accessed with managed identity, so credentials never live in configuration files." },
        { id: "ai", label: "App Insights", sub: "Traces + logs", x: 490, y: 230, note: "Receives correlated telemetry from every hop under one operation ID." },
      ],
      edges: [["app", "q"], ["q", "fn"], ["fn", "db"], ["app", "kv"], ["app", "ai"], ["fn", "ai"]],
    },
    projects: ["survey-marketplace"],
  },
  {
    id: "database",
    title: "Database engineering",
    icon: "Database",
    hue: "cyan",
    lead: "Query tuning starts with the execution plan. The fix is usually the right index or fewer columns, not more hardware.",
    points: [
      { title: "Read the plan first", text: "Compare estimated with actual rows. A large gap points to stale statistics or a predicate the optimizer cannot use." },
      { title: "Keep predicates sargable", text: "WHERE YEAR(CreatedAt) = 2026 forces a scan. A date range on the same column can seek." },
      { title: "Cover the hot queries", text: "INCLUDE the selected columns and the lookup disappears. Every index also slows writes, so each has to earn its place." },
    ],
    skills: [
      { name: "SQL Server", roles: ["maxis", "experis"] },
      { name: "SQL query optimization", roles: ["maxis"] },
      { name: "MySQL", roles: ["experis", "borderless"] },
      { name: "Cosmos DB", roles: ["borderless"] },
      { name: "MongoDB", roles: ["experis"] },
      { name: "Crystal Reports", roles: ["experis"] },
      { name: "SSRS", roles: "core" },
      { name: "Stored procedures and views", roles: "working" },
      { name: "Indexing", roles: "working" },
      { name: "CTEs and temporary tables", roles: "working" },
    ],
    code: [
      { title: "Covering index", lang: "sql", body: `-- Seek on the filter, read the output from the index itself.
CREATE NONCLUSTERED INDEX IX_Orders_Customer_Created
ON dbo.Orders (CustomerId, CreatedAt DESC)
INCLUDE (Total, Status);` },
      { title: "Stored procedure", lang: "sql", body: `CREATE OR ALTER PROCEDURE dbo.GetCustomerOrders
    @CustomerId INT,
    @From       DATE,
    @To         DATE
AS
BEGIN
    SET NOCOUNT ON;

    SELECT Id, CreatedAt, Total, Status
    FROM   dbo.Orders
    WHERE  CustomerId = @CustomerId
      AND  CreatedAt >= @From
      AND  CreatedAt <  DATEADD(DAY, 1, @To)
    ORDER BY CreatedAt DESC;
END;` },
      { title: "CTE", lang: "sql", body: `-- Latest order per customer without a correlated subquery.
WITH Ranked AS (
    SELECT CustomerId, Id, Total, CreatedAt,
           ROW_NUMBER() OVER (
               PARTITION BY CustomerId
               ORDER BY CreatedAt DESC) AS RowNo
    FROM dbo.Orders
)
SELECT c.Name, r.Id, r.Total, r.CreatedAt
FROM   Ranked r
JOIN   dbo.Customers c ON c.Id = r.CustomerId
WHERE  r.RowNo = 1;` },
    ],
    projects: ["e-commerce-platform", "smartsight"],
  },
  {
    id: "distributed",
    title: "Microservices and distributed systems",
    icon: "Workflow",
    hue: "teal",
    lead: "Once work crosses a process boundary, failure is a normal case. The design has to say what happens next.",
    points: [
      { title: "At least once, so idempotent", text: "Brokers redeliver. Consumers record processed message IDs, and a duplicate becomes a no-op." },
      { title: "Outbox before publish", text: "Saving the event in the same transaction as the data closes the gap where one succeeds and the other does not." },
      { title: "Orchestrate long workflows", text: "When a process has timers, approvals and compensation, a BPMN engine such as Camunda makes its state visible." },
    ],
    skills: [
      { name: "Microservices", roles: ["borderless"] },
      { name: "Service integration", roles: ["maxis", "borderless"] },
      { name: "Containers", roles: ["borderless"] },
      { name: "Camunda", roles: "core" },
      { name: "RabbitMQ", roles: "working" },
      { name: "Worker Services", roles: "working" },
      { name: "Event-driven architecture", roles: "working" },
    ],
    diagram: {
      caption: "Order placed, event published, services react independently",
      height: 330,
      nodes: [
        { id: "api", label: "Order API", sub: "Producer", x: 90, y: 165, note: "Saves the order and an outbox row in a single transaction." },
        { id: "ob", label: "Outbox", sub: "Same database", x: 270, y: 165, note: "A background worker reads this table and publishes, so an event is never lost if the broker is down." },
        { id: "mq", label: "RabbitMQ", sub: "Topic exchange", x: 460, y: 165, note: "Routes each event to every interested queue. Producers do not know who is listening." },
        { id: "bill", label: "Billing worker", sub: "Consumer", x: 690, y: 60, note: "Charges once per message ID, even when the message arrives twice." },
        { id: "mail", label: "Email worker", sub: "Consumer", x: 690, y: 165, note: "Can be offline for an hour without affecting orders. Its queue simply grows." },
        { id: "bpm", label: "Camunda", sub: "BPMN process", x: 690, y: 270, note: "Tracks long-running fulfilment with timers, human approval and compensation steps." },
      ],
      edges: [["api", "ob"], ["ob", "mq"], ["mq", "bill"], ["mq", "mail"], ["mq", "bpm"]],
    },
    code: [
      { title: "OrderWorker.cs", lang: "csharp", body: `// Acknowledge only after the work is committed.
protected override async Task ExecuteAsync(CancellationToken ct)
{
    var consumer = new AsyncEventingBasicConsumer(channel);
    consumer.ReceivedAsync += async (_, message) =>
    {
        try
        {
            await handler.HandleOnceAsync(message, ct);
            await channel.BasicAckAsync(message.DeliveryTag, false, ct);
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Message {Id} failed", message.BasicProperties.MessageId);
            // requeue: false sends it to the dead-letter exchange
            await channel.BasicNackAsync(message.DeliveryTag, false, false, ct);
        }
    };

    await channel.BasicConsumeAsync("billing.orders", autoAck: false, consumer, ct);
}` },
    ],
    projects: ["survey-marketplace"],
  },
  {
    id: "architecture",
    title: "System design and architecture",
    icon: "Boxes",
    hue: "indigo",
    lead: "Every box in a diagram should be there because removing it breaks something. Switch parts off and see what it costs.",
    points: [
      { title: "SOLID, in practice", text: "Mostly two habits: give a class one reason to change, and depend on an interface at each boundary you need to test or replace." },
      { title: "Patterns with a purpose", text: "Strategy for interchangeable payment providers, Decorator for caching or retries, Factory where construction has rules." },
      { title: "APIs are contracts", text: "Version them, page every list, return problem details for errors, and accept idempotency keys on writes that cost money." },
      { title: "Scale the bottleneck", text: "Stateless services scale out easily. The database usually does not, so caching and read models come before sharding." },
    ],
    skills: [
      { name: "Performance tuning", roles: ["maxis", "ltim", "infovision"] },
      { name: "Production support and triage", roles: ["ltim", "infovision"] },
      { name: "API design", roles: ["borderless", "infovision"] },
      { name: "High-availability environments", roles: ["ltim"] },
      { name: "SOLID and design patterns", roles: "working" },
      { name: "Clean Architecture", roles: "working" },
      { name: "Caching strategy", roles: "working" },
    ],
    projects: ["survey-marketplace", "e-commerce-platform"],
  },
  {
    id: "ai",
    title: "AI and LLM engineering",
    icon: "Sparkles",
    hue: "fuchsia",
    lead: "An LLM is an unreliable dependency with a remarkable API. Good integrations constrain its input, validate its output and keep a person in charge.",
    points: [
      { title: "Structured output, validated", text: "Ask for JSON against a schema, then validate it like any untrusted input. Invalid output retries or falls back." },
      { title: "Prompts are code", text: "Version them, review them and run them against saved examples before release." },
      { title: "AI-assisted development", text: "Cursor and Copilot speed up scaffolding, tests and refactoring. Review standards stay the same whoever typed the code." },
    ],
    skills: [
      { name: "LLM integration", roles: ["infovision"] },
      { name: "AI/ML application features", roles: ["experis", "infovision"] },
      { name: "Prompt engineering", roles: "core" },
      { name: "AI feature prototyping", roles: "core" },
      { name: "Cursor", roles: "core" },
      { name: "GitHub Copilot", roles: "working" },
    ],
    projects: ["real-estate-platform", "smartsight"],
  },
];
