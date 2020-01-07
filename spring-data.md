# Spring Data JPA

Let's give our backend a database to talk to.

Spring Framework includes a module "Spring Data JPA", where JPA refers to Java Persistence Annotations.  
It's a set of conventions from Jakarta EE, for persisting data to a database, without writing SQL queries.

The intention of JPA is that your code reads as though there's no database at all, and that you're just creating Java objects. Moreover: your code becomes database-agnostic, so that you don't get locked in to any particular technology.

## Installing a database

Let's install MariaDB. This is a fork of MySQL (open-source, with a permissive license).

https://mariadb.com/downloads/

Get the latest GA (General Availability) release for "MS Windows (64-bit)".

Run the installer. Follow [this guide](https://mariadb.com/kb/en/installing-mariadb-msi-packages-on-windows/) for an explanation of the options in the wizard.  
Be sure to remember the root password that you specify.  
I recommend installing MariaDB as a service.

If you're given an opportunity: set the default charset to `utf8mb4` (so that you can store foreign text and emoji), and the default collation to `utf8mb4_unicode_ci` (so that sorts put é, e and E together, and so that foreign text can be sorted).

### Run MariaDB

Press Windows R to open Windows' "Run" dialog. Type in `services.msc`, and search for the service named "MySQL". Start it if it's not already running.

If you did not install MariaDB as a service, the other way to start it up is as follows:

- Find MariaDB in Program Files.  
- Use your command-line shell to run the executable `bin\mysqld.exe` (MySQL Daemon).

### Connect to MariaDB

Open IntelliJ IDEA Ultimate Edition. If you were unable to get a trial of this product, download a trial of JetBrains DataGrip (which gives you just the database feature of IntelliJ IDEA Ultimate).

Open the "Database" toolwindow (should be in the top-right of your workspace, along the right edge). Add a new MariaDB Data Source.  
Download missing driver files if required.

Test Connection to localhost:3306, with user root and with the password you specified during installation of MariaDB.

Once you've confirmed that the connection works: press OK to save this Data Source.

#### Debugging a failed connection

If connection fails: we need to revisit our assumptions. Here's some sanity checks that you can do.

You can check whether there's a process `mysqld.exe` bound to port 3306, and see which IP addresses it's bound to:

```bash
netstat -ab
```

You can check whether it's possible to talk to the service running on `localhost:3306`:

```bash
curl -o - telnet://localhost:3306
```

You can check Task Manager to see whether there's a MySQL or MariaDB process running. Press Ctrl Shift Esc.

If you are connected, but your password is rejected: try a blank password (this is the default for the root user in MariaDB).

## Provisioning a database

Assuming you've successfully setup a Data Source in IntelliJ: let's make our first database schema and tables.

Use the Database toolwindow in IntelliJ, and connect to your Data Source. Add a new schema, `friendface` like so:

```sql
create schema friendface charset utf8mb4 collate utf8mb4_unicode_ci;
```

There's no user interface to choose charset and collation, so we'll have to type the query manually.

### Add a table

Let's add our first table, `users`. This should be possible from the UI. Specify columns such that you create a table like this:

```sql
create table users
(
  username varchar(50) not null
    primary key
);
```

## Add some data

Now click the "QL" button to get a console into which to write SQL queries.

Insert some users like so:

```sql
insert into users
    (username)
values
    ('frodo'),
    ('sam');
```