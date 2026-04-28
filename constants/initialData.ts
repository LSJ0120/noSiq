import { Category, KnowledgePoint } from '../types';

export const initialCategories: Category[] = [
  { id: 'java-basic', name: 'Java基础', order: 0 },
  { id: 'mysql', name: 'Mysql', order: 1 },
  { id: 'redis', name: 'Redis', order: 2 },
  { id: 'ssm', name: 'SSM', order: 3 },
  { id: 'springboot', name: 'SpringBoot/SpringCloud', order: 4 },
  { id: 'kafka', name: 'Kafka', order: 5 },
  { id: 'jvm', name: 'JVM', order: 6 },
];

export const initialKnowledgePoints: KnowledgePoint[] = [
  // Java基础
  {
    id: 'jb-1',
    question: 'HashMap的工作原理',
    answer: 'HashMap基于哈希表实现，使用put(key, value)存储数据。当添加元素时，会调用hash(key)计算hash值，然后根据数组长度计算索引位置。如果该位置已有元素，则使用链表或红黑树解决冲突（JDK 1.8后当链表长度超过8时转为红黑树）。\n\nget(key)时同样通过hash定位索引位置，若是链表则遍历查找，若是红黑树则二分查找。\n\n扩容机制：默认容量16，负载因子0.75。当元素数量超过capacity*loadFactor时，会扩容为原来的2倍，并重新计算所有元素的索引位置。',
    categoryId: 'java-basic',
  },
  {
    id: 'jb-2',
    question: 'ConcurrentHashMap如何保证线程安全',
    answer: 'JDK 1.7采用分段锁（Segment数组），每个Segment继承ReentrantLock，默认16个段，实现粗粒度锁。\n\nJDK 1.8采用CAS+synchronized实现：\n1. 数组元素为空时，使用CAS写入\n2. 数组元素非空时，使用synchronized锁住头节点\n3. 链表转红黑树时也会加锁\n\n比JDK 1.7的优势：降低锁粒度，只锁单个bucket；使用CAS+synchronized更轻量。',
    categoryId: 'java-basic',
  },
  {
    id: 'jb-3',
    question: 'volatile的作用和原理',
    answer: '作用：保证可见性和有序性，不保证原子性。\n\n原理：\n1. 可见性：对volatile变量的写操作会立即刷新到主内存，同时使其他CPU缓存中该变量的缓存无效\n2. 有序性：通过内存屏障（Memory Barrier）禁止指令重排序\n\n场景：\n- 状态标志位\n- 单例模式（双重检查锁）\n- 哨兵对象',
    categoryId: 'java-basic',
  },
  {
    id: 'jb-4',
    question: 'synchronized和ReentrantLock的区别',
    answer: 'synchronized：\n- JVM内置关键字，自动释放锁\n- 不可中断，非公平锁\n- 支持锁粗化、锁消除\n- 无法获取锁尝试超时\n\nReentrantLock：\n- JDK并发包中的类，手动释放锁\n- 可中断，可设置公平/非公平\n- 支持tryLock()尝试获取锁\n- 支持多条件（Condition）\n- 支持读写分离（ReadWriteLock）',
    categoryId: 'java-basic',
  },
  {
    id: 'jb-5',
    question: 'ArrayList和LinkedList的区别',
    answer: 'ArrayList：\n- 基于动态数组，内存连续\n- 查询快O(1)，增删慢O(n)\n- 首次添加时扩容为10，之后按1.5倍扩容\n- 适合随机访问场景\n\nLinkedList：\n- 基于双向链表，内存不连续\n- 查询慢O(n)，增删快O(1)（已知位置）\n- 无需扩容，每个节点单独分配内存\n- 适合频繁增删场景\n- 同时实现了Queue接口，可作为栈、队列使用',
    categoryId: 'java-basic',
  },
  {
    id: 'jb-6',
    question: 'HashMap和HashTable的区别',
    answer: '1. 线程安全：HashTable使用synchronized修饰所有方法，线程安全；HashMap非线程安全\n2. null支持：HashMap允许key和value为null；HashTable不允许\n3. 性能：HashMap比HashTable性能更好\n4. 扩容机制：HashMap扩容为2倍，HashTable扩容为2倍+1\n5. 迭代器：HashMap使用Iterator；HashTable使用Enumeration\n6. 父类：HashMap继承AbstractMap，HashTable继承Dictionary',
    categoryId: 'java-basic',
  },
  {
    id: 'jb-7',
    question: 'ThreadLocal的作用和原理',
    answer: '作用：为每个线程提供独立的变量副本，实现线程隔离。\n\n原理：\n- 每个Thread对象都有一个ThreadLocalMap\n- ThreadLocalMap的key是ThreadLocal对象（弱引用），value是变量副本\n- 使用ThreadLocal.set(value)时，实际存入当前线程的ThreadLocalMap\n- 使用ThreadLocal.get()时，从当前线程的ThreadLocalMap取值\n\n注意事项：\n- 线程池中使用时需注意内存泄漏（ThreadLocal未显式remove）\n- 建议使用static的ThreadLocal\n- 父线程的ThreadLocal无法传递到子线程',
    categoryId: 'java-basic',
  },
  {
    id: 'jb-8',
    question: 'sleep()和wait()的区别',
    answer: 'sleep()：\n- Thread类静态方法\n- 持有对象锁\n- 时间到了自动唤醒\n- 可在任何地方调用\n- 不释放监视器锁\n\nwait()：\n- Object类实例方法\n- 释放对象锁\n- 需要notify()/notifyAll()唤醒或超时\n- 只能在synchronized块中调用\n- 释放监视器锁\n\n典型用法：sleep用于暂停线程，wait用于线程间通信',
    categoryId: 'java-basic',
  },

  // Mysql
  {
    id: 'mysql-1',
    question: 'Mysql索引类型及失效条件',
    answer: '索引类型：\n1. 主键索引：唯一非空\n2. 唯一索引：唯一可空\n3. 普通索引：无限制\n4. 全文索引：文本内容搜索\n5. 组合索引：多列组合\n\n索引失效条件：\n1. 使用LIKE以%开头\n2. 使用OR连接（OR一边有索引一边没有）\n3. 使用NOT、<>、!=（范围查询可能仍用索引）\n4. 对索引列进行函数运算\n5. 类型转换（字符串不加引号）\n6. 使用IS NULL/IS NOT NULL（部分优化器可能仍用）\n7. 组合索引不符合最左前缀原则',
    categoryId: 'mysql',
  },
  {
    id: 'mysql-2',
    question: 'Mysql事务隔离级别及各自解决的问题',
    answer: '读未提交（Read Uncommitted）：\n- 最低级别，存在脏读\n- 事务可以看到其他事务未提交的数据\n\n读已提交（Read Committed）：\n- 解决脏读，但存在不可重复读\n- 只能看到其他事务已提交的数据\n\n可重复读（Repeatable Read）：\n- Mysql默认级别\n- 解决脏读、不可重复读，存在幻读\n- 使用MVCC+Next-Key Lock解决幻读\n\n串行化（Serializable）：\n- 最高级别，完全串行执行\n- 解决所有并发问题，但性能最差',
    categoryId: 'mysql',
  },
  {
    id: 'mysql-3',
    question: 'InnoDB和MyISAM的区别',
    answer: 'InnoDB：\n- 支持事务（ACID）\n- 支持行级锁\n- 支持外键\n- 使用聚集索引（主键索引和数据行一起存储）\n- 支持崩溃恢复\n- 适用于高并发、事务场景\n\nMyISAM：\n- 不支持事务\n- 支持表级锁\n- 不支持外键\n- 使用非聚集索引（索引和数分开存储）\n- 支持全文索引\n- 适用于只读、表较小场景\n\n锁粒度：InnoDB行锁（其实是对索引加锁），MyISAM表锁',
    categoryId: 'mysql',
  },
  {
    id: 'mysql-4',
    question: 'Mysql慢查询优化',
    answer: '1. EXPLAIN分析执行计划\n2. 检查索引是否生效\n3. 避免SELECT *，只查需要的字段\n4. 减少JOIN和子查询\n5. 添加合适索引\n6. 优化LIMIT分页（延迟关联）\n7. 避免大事务\n8. 读写分离\n9. 分库分表\n10. 开启慢查询日志分析',
    categoryId: 'mysql',
  },
  {
    id: 'mysql-5',
    question: 'MVCC原理',
    answer: 'MVCC（多版本并发控制）：\n\n原理：每行数据存在两个隐藏列：创建版本号和删除版本号。\n\n查询时：\n- 只能看到创建版本号<=当前事务版本号的数据\n- 删除版本号要么为空，要么>当前事务版本号\n\n实现：\n- 读已提交：在每次SELECT时生成新的ReadView\n- 可重复读：在第一次SELECT时生成ReadView，之后复用\n\nReadView包含：m_ids（活跃事务ID列表）、min_trx_id、max_trx_id、creator_trx_id',
    categoryId: 'mysql',
  },

  // Redis
  {
    id: 'redis-1',
    question: 'Redis数据类型及使用场景',
    answer: 'String：缓存、计数器、分布式锁\nList：队列、关注列表、最新消息\nHash：对象缓存、购物车\nSet：标签、好友、抽奖\nZSet：排行榜、延迟队列\nBitmaps：签到、活跃用户统计\nHyperLogLog：UV统计\nGeo：地理位置\nStream：消息队列',
    categoryId: 'redis',
  },
  {
    id: 'redis-2',
    question: 'Redis持久化机制',
    answer: 'RDB（Redis Database）：\n- 定时生成数据快照\n- fork子进程完成备份\n- 恢复快，但可能丢失最近数据\n- 配置：save 900 1 / save 300 10\n\nAOF（Append Only File）：\n- 记录所有写操作命令\n- 三种同步策略：always/everysec/no\n- 文件大但更安全\n- 重写压缩（AOF rewrite）\n\n混合持久化（RDB+AOF）：\n- AOF重写时使用RDB格式开头\n- 兼顾恢复速度和安全性',
    categoryId: 'redis',
  },
  {
    id: 'redis-3',
    question: '缓存穿透、击穿、雪崩及解决方案',
    answer: '缓存穿透（查询不存在的数据）：\n- 布隆过滤器\n- 缓存空值\n- 严格参数校验\n\n缓存击穿（热点key过期）：\n- 互斥锁\n- 永不过期\n- 逻辑过期\n\n缓存雪崩（大量key同时过期）：\n- 随机过期时间\n- 永不过期\n- 高可用架构',
    categoryId: 'redis',
  },
  {
    id: 'redis-4',
    question: 'Redis分布式锁',
    answer: '实现方式：\nSET key value NX PX timeout\n\n问题：\n1. 锁误删（任务未完成但锁过期）→ 延时至删除\n2. 可重入（同一线程多次获取）→ 计数器\n3. 主从切换导致锁丢失 → RedLock算法\n\n推荐方案：\n- Redisson客户端\n- 或使用RedLock（多节点加锁，更安全但性能低）',
    categoryId: 'redis',
  },

  // SSM
  {
    id: 'ssm-1',
    question: 'Spring Bean生命周期',
    answer: '1. 实例化（Instantiation）\n2. 属性填充（Populate）\n3. 初始化（Initialization）\n   - BeanNameAware.setBeanName()\n   - BeanFactoryAware.setBeanFactory()\n   - ApplicationContextAware.setApplicationContext()\n   - BeanPostProcessor.postProcessBeforeInitialization()\n   - @PostConstruct初始化方法\n   - InitializingBean.afterPropertiesSet()\n   - init-method\n   - BeanPostProcessor.postProcessAfterInitialization()\n5. 销毁（Destruction）\n   - @PreDestroy销毁方法\n   - DisposableBean.destroy()\n   - destroy-method',
    categoryId: 'ssm',
  },
  {
    id: 'ssm-2',
    question: 'IoC和DI的区别',
    answer: 'IoC（控制反转）：\n- 将对象的创建和管理权反转给Spring容器\n- 传统方式程序主动创建依赖对象\n- IoC方式由容器被动创建和注入\n\nDI（依赖注入）：\n- IoC的具体实现方式\n- Spring容器通过反射或CGLIB动态代理注入依赖\n- 注入方式：构造函数、Setter方法、字段注入\n\n关系：DI是IoC的实现方式，IoC是设计理念',
    categoryId: 'ssm',
  },
  {
    id: 'ssm-3',
    question: 'Spring事务传播行为',
    answer: 'REQUIRED（默认）：存在事务加入，不存在创建新事务\nSUPPORTS：存在事务加入，不存在以非事务执行\nMANDATORY：存在事务加入，不存在抛异常\nREQUIRES_NEW：创建新事务，挂起当前事务\nNOT_SUPPORTED：以非事务执行，挂起当前事务\nNEVER：以非事务执行，存在事务抛异常\nNESTED：存在事务嵌套执行，不存在创建新事务',
    categoryId: 'ssm',
  },

  // SpringBoot/SpringCloud
  {
    id: 'springboot-1',
    question: 'SpringBoot自动配置原理',
    answer: '1. @SpringBootApplication = @Configuration + @EnableAutoConfiguration + @ComponentScan\n2. @EnableAutoConfiguration通过@Import导入AutoConfigurationImportSelector\n3. SpringFactor加载META-INF/spring.factories\n4. 过滤掉没@Configuration的和不满足条件的配置类\n5. 通过@Conditional系列注解判断是否加载\n6. 使用@Bean定义框架组件Bean',
    categoryId: 'springboot',
  },
  {
    id: 'springboot-2',
    question: 'SpringCloud核心组件及作用',
    answer: 'Eureka/Nacos：服务注册与发现\nRibbon/Feign：负载均衡和服务调用\nHystrix/Sentinel：熔断器，服务限流降级\nGateway：API网关，路由、过滤\nConfig：配置中心\nBus：消息总线\nSleuth+Zipkin：链路追踪',
    categoryId: 'springboot',
  },
  {
    id: 'springboot-3',
    question: '服务注册发现流程',
    answer: '1. 服务提供者启动时向注册中心注册自己的信息\n2. 注册中心保存服务名、地址列表\n3. 消费者启动时向注册中心订阅服务\n4. 注册中心推送可用服务列表给消费者\n5. 消费者调用时通过负载均衡选择服务\n6. 服务下线时通知注册中心',
    categoryId: 'springboot',
  },

  // Kafka
  {
    id: 'kafka-1',
    question: 'Kafka ISR机制',
    answer: 'ISR（In-Sync Replicas）：\n\nLeader维护一个动态ISR集合，包含与Leader保持同步的Follower。\n\n判定同步条件：\n- Follower在replica.lag.time.max.ms内发送fetch请求\n- 或Follower复制的最新消息 offset 差值 < maxLag\n\n写入条件：\n- Producer收到ISR中所有副本的确认\n- 或等待ISR中指定数量副本确认\n\n问题：ISR收缩可能导致数据丢失，ISR扩张需要重新加入',
    categoryId: 'kafka',
  },
  {
    id: 'kafka-2',
    question: 'Kafka消费者组概念',
    answer: '概念：同一消费者组内的消费者共同承担订阅主题的分片。\n\n特点：\n- 组内消费者数量不影响主题分区数\n- 一个分区只能被组内一个消费者消费\n- 不同消费者组消费同一主题互不影响\n- 消费者数量最多等于分区数\n\n重平衡：\n- 消费者加入或离开时触发\n- 由Group Coordinator发起\n- 重平衡期间消费者无法消费消息',
    categoryId: 'kafka',
  },
  {
    id: 'kafka-3',
    question: 'Kafka如何保证消息顺序',
    answer: '1. 分区内有序：单分区内有序\n2. 全局有序：单分区或业务层面合并\n3. 消息键（Key）相同则到同一分区\n4. 指定分区发送\n5. 通过max.in.flight.requests.per.connection=1保证同一连接有序',
    categoryId: 'kafka',
  },

  // JVM
  {
    id: 'jvm-1',
    question: 'JVM垃圾回收算法',
    answer: '标记清除（Mark-Sweep）：\n- 标记存活对象，清除未标记对象\n- 缺点：产生内存碎片\n\n复制算法（Copying）：\n- 将内存分为两块，存活对象复制到另一块\n- 优点：无碎片；缺点：浪费一半内存\n- 用于新生代（Eden:Survivor=8:1）\n\n标记整理（Mark-Compact）：\n- 标记后移动存活对象到一端\n- 优点：无碎片；缺点：移动成本高\n- 用于老年代\n\n分代收集：根据对象存活周期选择算法',
    categoryId: 'jvm',
  },
  {
    id: 'jvm-2',
    question: 'JVM类加载机制',
    answer: '加载过程：\n1. 加载：读取字节码，双亲委派加载类\n2. 链接：验证（文件格式、元数据、字节码、符号引用）→ 准备（静态变量赋初值）→ 解析（符号引用转直接引用）\n3. 初始化：执行<clinit>（静态赋值块、静态变量赋值）\n\n类加载器：\n- BootstrapClassLoader（C++实现）\n- ExtensionClassLoader（Java实现）\n- AppClassLoader（Java实现）\n\n双亲委派：类加载请求先向上传递，只有父加载器无法加载时才自己加载。作用：保证类加载唯一性，避免重复加载。',
    categoryId: 'jvm',
  },
  {
    id: 'jvm-3',
    question: '什么情况下会触发Full GC',
    answer: '1. 老年代空间不足\n2. 元空间（MetaSpace）不足\n3. System.gc()建议Full GC\n4. 分配担保失败（Minor GC前检查老年代是否能容纳晋升对象）\n5. Concurrent Mode Failure（CMS并发收集时，老年代空间不足）\n\n优化建议：\n- 合理设置年轻代/老年代比例\n- 减少大对象直接进入老年代\n- 合理设置元空间大小\n- 避免频繁Full GC',
    categoryId: 'jvm',
  },
  {
    id: 'jvm-4',
    question: 'G1垃圾收集器特点',
    answer: '1. 面向服务端，替代CMS\n2. 将堆划分为多个大小相等的Region\n3. 优先回收价值最大的Region\n4. 整体标记-整理，局部复制\n5. 可设置停顿时间（-XX:MaxGCPauseMillis）\n6. 无碎片化问题\n7. 并发标记，STW更短\n8. 适合大堆（>4GB）场景',
    categoryId: 'jvm',
  },
];
