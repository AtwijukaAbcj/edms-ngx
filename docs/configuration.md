# Configuration

Edms provides a wide range of customizations. Depending on how you
run edms, these settings have to be defined in different places.

Certain configuration options may be set via the UI. This currently includes
common [OCR](#ocr) related settings and some frontend settings. If set, these will take
preference over the settings via environment variables. If not set, the environment setting
or applicable default will be utilized instead.

-   If you run edms on docker, `edms.conf` is not used.
    Rather, configure edms by copying necessary options to
    `docker-compose.env`.

-   If you are running edms on anything else, edms will search
    for the configuration file in these locations and use the first one
    it finds:
    -   The environment variable `EDMS_CONFIGURATION_PATH`
    -   `/path/to/edms/edms.conf`
    -   `/etc/edms.conf`
    -   `/usr/local/etc/edms.conf`

## Required services

### Redis Broker

#### [`EDMS_REDIS=<url>`](#EDMS_REDIS) {#EDMS_REDIS}

: This is required for processing scheduled tasks such as email
fetching, index optimization and for training the automatic document
matcher.

    -   If your Redis server needs login credentials EDMS_REDIS =
        `redis://<username>:<password>@<host>:<port>`
    -   With the requirepass option EDMS_REDIS =
        `redis://:<password>@<host>:<port>`
    -   To include the redis database index EDMS_REDIS =
        `redis://<username>:<password>@<host>:<port>/<DBIndex>`

    [More information on securing your Redis
    Instance](https://redis.io/docs/latest/operate/oss_and_stack/management/security).

    Defaults to `redis://localhost:6379`.

#### [`EDMS_REDIS_PREFIX=<prefix>`](#EDMS_REDIS_PREFIX) {#EDMS_REDIS_PREFIX}

: Prefix to be used in Redis for keys and channels. Useful for sharing one Redis server among multiple Edms instances.

    Defaults to no prefix.

### Database

By default, Edms uses **SQLite** with a database stored at `data/db.sqlite3`.
To switch to **PostgreSQL** or **MariaDB**, set [`EDMS_DBHOST`](#EDMS_DBHOST) and optionally configure other
database-related environment variables.

#### [`EDMS_DBHOST=<hostname>`](#EDMS_DBHOST) {#EDMS_DBHOST}

: If unset, Edms uses **SQLite** by default.

    Set `EDMS_DBHOST` to switch to PostgreSQL or MariaDB instead.

#### [`EDMS_DBENGINE=<engine_name>`](#EDMS_DBENGINE) {#EDMS_DBENGINE}

: Optional. Specifies the database engine to use when connecting to a remote database.
Available options are `postgresql` and `mariadb`.

    Defaults to `postgresql` if `EDMS_DBHOST` is set.

    !!! warning

        Using MariaDB comes with some caveats. See [MySQL Caveats](advanced_usage.md#mysql-caveats).

#### [`EDMS_DBPORT=<port>`](#EDMS_DBPORT) {#EDMS_DBPORT}

: Port to use when connecting to PostgreSQL or MariaDB.

    Default is `5432` for PostgreSQL and `3306` for MariaDB.

#### [`EDMS_DBNAME=<name>`](#EDMS_DBNAME) {#EDMS_DBNAME}

: Name of the database to connect to when using PostgreSQL or MariaDB.

    Defaults to "edms".

#### [`EDMS_DBUSER=<name>`](#EDMS_DBUSER) {#EDMS_DBUSER}

: Username for authenticating with the PostgreSQL or MariaDB database.

    Defaults to "edms".

#### [`EDMS_DBPASS=<password>`](#EDMS_DBPASS) {#EDMS_DBPASS}

: Password for the PostgreSQL or MariaDB database user.

    Defaults to "edms".

#### [`EDMS_DBSSLMODE=<mode>`](#EDMS_DBSSLMODE) {#EDMS_DBSSLMODE}

: SSL mode to use when connecting to PostgreSQL or MariaDB.

    See [the official documentation about
    sslmode for PostgreSQL](https://www.postgresql.org/docs/current/libpq-ssl.html).

    See [the official documentation about
    sslmode for MySQL and MariaDB](https://dev.mysql.com/doc/refman/8.0/en/connection-options.html#option_general_ssl-mode).

    *Note*: SSL mode values differ between PostgreSQL and MariaDB.

    Default is `prefer` for PostgreSQL and `PREFERRED` for MariaDB.

#### [`EDMS_DBSSLROOTCERT=<ca-path>`](#EDMS_DBSSLROOTCERT) {#EDMS_DBSSLROOTCERT}

: Path to the SSL root certificate used to verify the database server.

    See [the official documentation about
    sslmode for PostgreSQL](https://www.postgresql.org/docs/current/libpq-ssl.html).
    Changes the location of `root.crt`.

    See [the official documentation about
    sslmode for MySQL and MariaDB](https://dev.mysql.com/doc/refman/8.0/en/connection-options.html#option_general_ssl-ca).

    Defaults to unset, using the standard location in the home directory.

#### [`EDMS_DBSSLCERT=<client-cert-path>`](#EDMS_DBSSLCERT) {#EDMS_DBSSLCERT}

: Path to the client SSL certificate used when connecting securely.

    See [the official documentation about
    sslmode for PostgreSQL](https://www.postgresql.org/docs/current/libpq-ssl.html).

    See [the official documentation about
    sslmode for MySQL and MariaDB](https://dev.mysql.com/doc/refman/8.0/en/connection-options.html#option_general_ssl-cert).

    Changes the location of `postgresql.crt`.

    Defaults to unset, using the standard location in the home directory.

#### [`EDMS_DBSSLKEY=<client-cert-key>`](#EDMS_DBSSLKEY) {#EDMS_DBSSLKEY}

: Path to the client SSL private key used when connecting securely.

    See [the official documentation about
    sslmode for PostgreSQL](https://www.postgresql.org/docs/current/libpq-ssl.html).

    See [the official documentation about
    sslmode for MySQL and MariaDB](https://dev.mysql.com/doc/refman/8.0/en/connection-options.html#option_general_ssl-key).

    Changes the location of `postgresql.key`.

    Defaults to unset, using the standard location in the home directory.

#### [`EDMS_DB_TIMEOUT=<int>`](#EDMS_DB_TIMEOUT) {#EDMS_DB_TIMEOUT}

: Sets how long a database connection should wait before timing out.

    For SQLite, this sets how long to wait if the database is locked.
    For PostgreSQL or MariaDB, this sets the connection timeout.

    Defaults to unset, which uses Django’s built-in defaults.

#### [`EDMS_DB_READ_CACHE_ENABLED=<bool>`](#EDMS_DB_READ_CACHE_ENABLED) {#EDMS_DB_READ_CACHE_ENABLED}

: Caches the database read query results into Redis. This can significantly improve application response times by caching database queries, at the cost of slightly increased memory usage.

    Defaults to `false`.

    !!! danger

    **Do not modify the database outside the application while it is running.**
    This includes actions such as restoring a backup, upgrading the database, or performing manual inserts. All external modifications must be done **only when the application is stopped**.
    After making any such changes, you **must invalidate the DB read cache** using the `invalidate_cachalot` management command.

#### [`EDMS_READ_CACHE_TTL=<int>`](#EDMS_READ_CACHE_TTL) {#EDMS_READ_CACHE_TTL}

: Specifies how long (in seconds) read data should be cached.

    Allowed values are between `1` (one second) and `31536000` (one year). Defaults to `3600` (one hour).

    !!! warning

    A high TTL increases memory usage over time. Memory may be used until end of TTL, even if the cache is invalidated with the `invalidate_cachalot` command.

In case of an out-of-memory (OOM) situation, Redis may stop accepting new data — including cache entries, scheduled tasks, and documents to consume.
If your system has limited RAM, consider configuring a dedicated Redis instance for the read cache, with a memory limit and the eviction policy set to `allkeys-lru`.
For more details, refer to the [Redis eviction policy documentation](https://redis.io/docs/latest/develop/reference/eviction/), and see the `EDMS_READ_CACHE_REDIS_URL` setting to specify a separate Redis broker.

#### [`EDMS_READ_CACHE_REDIS_URL=<url>`](#EDMS_READ_CACHE_REDIS_URL) {#EDMS_READ_CACHE_REDIS_URL}

: Defines the Redis instance used for the read cache.

    Defaults to `None`.

    !!! Note
    If this value is not set, the same Redis instance used for scheduled tasks will be used for caching as well.

## Optional Services

### Tika {#tika}

Edms can make use of [Tika](https://tika.apache.org/) and
[Gotenberg](https://gotenberg.dev/) for parsing and converting
"Office" documents (such as ".doc", ".xlsx" and ".odt").
Tika and Gotenberg are also needed to allow parsing of E-Mails (.eml).

If you wish to use this, you must provide a Tika server and a Gotenberg server,
configure their endpoints, and enable the feature.

#### [`EDMS_TIKA_ENABLED=<bool>`](#EDMS_TIKA_ENABLED) {#EDMS_TIKA_ENABLED}

: Enable (or disable) the Tika parser.

    Defaults to false.

#### [`EDMS_TIKA_ENDPOINT=<url>`](#EDMS_TIKA_ENDPOINT) {#EDMS_TIKA_ENDPOINT}

: Set the endpoint URL where Edms can reach your Tika server.

    Defaults to "<http://localhost:9998>".

#### [`EDMS_TIKA_GOTENBERG_ENDPOINT=<url>`](#EDMS_TIKA_GOTENBERG_ENDPOINT) {#EDMS_TIKA_GOTENBERG_ENDPOINT}

: Set the endpoint URL where Edms can reach your Gotenberg server.

    Defaults to "<http://localhost:3000>".

If you run edms on docker, you can add those services to the
Docker Compose file (see the provided
[`docker-compose.sqlite-tika.yml`](https://github.com/EDMS/blob/main/docker/compose/docker-compose.sqlite-tika.yml)
file for reference).

Add all three configuration parameters to your configuration. If using
Docker, this may be the `environment` key of the webserver or a
`docker-compose.env` file. Bare metal installations may have a `.conf` file
containing the configuration parameters. Be sure to use the correct format
and watch out for indentation if editing the YAML file.

### Email Parsing

#### [`EDMS_EMAIL_PARSE_DEFAULT_LAYOUT=<int>`](#EDMS_EMAIL_PARSE_DEFAULT_LAYOUT) {#EDMS_EMAIL_PARSE_DEFAULT_LAYOUT}

: The default layout to use for emails that are consumed as documents. Must be one of the integer choices below. Note that mail
rules can specify this setting, thus this fallback is used for the default selection and for .eml files consumed by other means.

    - `1` = Text, then HTML
    - `2` = HTML, then text
    - `3` = HTML only
    - `4` = Text only

## Paths and folders

#### [`EDMS_CONSUMPTION_DIR=<path>`](#EDMS_CONSUMPTION_DIR) {#EDMS_CONSUMPTION_DIR}

: This is where your documents should go to be consumed. Make sure that
it exists and that the user running the edms service can
read/write its contents before you start Edms.

    Don't change this when using docker, as it only changes the path
    within the container. Change the local consumption directory in the
    docker-compose.yml file instead.

    Defaults to "../consume/", relative to the "src" directory.

#### [`EDMS_DATA_DIR=<path>`](#EDMS_DATA_DIR) {#EDMS_DATA_DIR}

: This is where edms stores all its data (search index, SQLite
database, classification model, etc).

    Defaults to "../data/", relative to the "src" directory.

#### [`EDMS_EMPTY_TRASH_DIR=<path>`](#EDMS_EMPTY_TRASH_DIR) {#EDMS_EMPTY_TRASH_DIR}

: When documents are deleted (e.g. after emptying the trash) the original files will be moved here
instead of being removed from the filesystem. Only the original version is kept.

    This must be writeable by the user running edms. When running
    inside docker, ensure that this path is within a permanent volume
    (such as "../media/trash") so it won't get lost on upgrades.

    Note that the directory must exist prior to using this setting.

    Defaults to empty (i.e. really delete files).

    This setting was previously named EDMS_TRASH_DIR.

#### [`EDMS_MEDIA_ROOT=<path>`](#EDMS_MEDIA_ROOT) {#EDMS_MEDIA_ROOT}

: This is where your documents and thumbnails are stored.

    You can set this and EDMS_DATA_DIR to the same folder to have
    edms store all its data within the same volume.

    Defaults to "../media/", relative to the "src" directory.

#### [`EDMS_STATICDIR=<path>`](#EDMS_STATICDIR) {#EDMS_STATICDIR}

: Override the default STATIC_ROOT here. This is where all static
files created using "collectstatic" manager command are stored.

    Unless you're doing something fancy, there is no need to override
    this.  If this is changed, you may need to run
    `collectstatic` again.

    Defaults to "../static/", relative to the "src" directory.

#### [`EDMS_FILENAME_FORMAT=<format>`](#EDMS_FILENAME_FORMAT) {#EDMS_FILENAME_FORMAT}

: Changes the filenames edms uses to store documents in the media
directory. See [File name handling](advanced_usage.md#file-name-handling) for details.

    Default is none, which disables this feature.

#### [`EDMS_FILENAME_FORMAT_REMOVE_NONE=<bool>`](#EDMS_FILENAME_FORMAT_REMOVE_NONE) {#EDMS_FILENAME_FORMAT_REMOVE_NONE}

: Tells edms to replace placeholders in
`EDMS_FILENAME_FORMAT` that would resolve to
'none' to be omitted from the resulting filename. This also holds
true for directory names. See [File name handling](advanced_usage.md#empty-placeholders) for
details.

    Defaults to `false` which disables this feature.

#### [`EDMS_LOGGING_DIR=<path>`](#EDMS_LOGGING_DIR) {#EDMS_LOGGING_DIR}

: This is where edms will store log files.

    Defaults to `EDMS_DATA_DIR/log/`.

#### [`EDMS_NLTK_DIR=<path>`](#EDMS_NLTK_DIR) {#EDMS_NLTK_DIR}

: This is where edms will search for the data required for NLTK
processing, if you are using it. If you are using the Docker image,
this should not be changed, as the data is included in the image
already.

Previously, the location defaulted to `EDMS_DATA_DIR/nltk`.
Unless you are using this in a bare metal install or other setup,
this folder is no longer needed and can be removed manually.

Defaults to `/usr/share/nltk_data`

#### [`EDMS_MODEL_FILE=<path>`](#EDMS_MODEL_FILE) {#EDMS_MODEL_FILE}

: This is where edms will store the classification model.

    Defaults to `EDMS_DATA_DIR/classification_model.pickle`.

## Logging

#### [`EDMS_LOGROTATE_MAX_SIZE=<num>`](#EDMS_LOGROTATE_MAX_SIZE) {#EDMS_LOGROTATE_MAX_SIZE}

: Maximum file size for log files before they are rotated, in bytes.

    Defaults to 1 MiB.

#### [`EDMS_LOGROTATE_MAX_BACKUPS=<num>`](#EDMS_LOGROTATE_MAX_BACKUPS) {#EDMS_LOGROTATE_MAX_BACKUPS}

: Number of rotated log files to keep.

    Defaults to 20.

## Hosting & Security {#hosting-and-security}

#### [`EDMS_SECRET_KEY=<key>`](#EDMS_SECRET_KEY) {#EDMS_SECRET_KEY}

: Edms uses this to make session tokens. If you expose edms
on the internet, you need to change this, since the default secret
is well known.

    Use any sequence of characters. The more, the better. You don't
    need to remember this. Just face-roll your keyboard.

    Default is listed in the file `src/edms/settings.py`.

#### [`EDMS_URL=<url>`](#EDMS_URL) {#EDMS_URL}

: This setting can be used to set the three options below
(ALLOWED_HOSTS, CORS_ALLOWED_HOSTS and CSRF_TRUSTED_ORIGINS). If the
other options are set the values will be combined with this one. Do
not include a trailing slash. E.g. <https://edms.domain.com>

    Defaults to empty string, leaving the other settings unaffected.

    !!! note

        This value cannot contain a path (e.g. domain.com/path), even if
        you are installing EDMS at a subpath.

#### [`EDMS_CSRF_TRUSTED_ORIGINS=<comma-separated-list>`](#EDMS_CSRF_TRUSTED_ORIGINS) {#EDMS_CSRF_TRUSTED_ORIGINS}

: A list of trusted origins for unsafe requests (e.g. POST). As of
Django 4.0 this is required to access the Django admin via the web.
See the [Django project documentation on the settings](https://docs.djangoproject.com/en/4.1/ref/settings/#csrf-trusted-origins)

    Can also be set using EDMS_URL (see above).

    Defaults to empty string, which does not add any origins to the
    trusted list.

#### [`EDMS_ALLOWED_HOSTS=<comma-separated-list>`](#EDMS_ALLOWED_HOSTS) {#EDMS_ALLOWED_HOSTS}

: If you're planning on putting Edms on the open internet, then
you really should set this value to the domain name you're using.
Failing to do so leaves you open to HTTP host header attacks.
You can read more about this in [the Django project's documentation](https://docs.djangoproject.com/en/4.1/topics/security/#host-header-validation)

    Just remember that this is a comma-separated list, so
    "example.com" is fine, as is "example.com,www.example.com", but
    NOT " example.com" or "example.com,"

    Can also be set using EDMS_URL (see above).

    "localhost" is always allowed for docker healthcheck

    Defaults to "\*", which is all hosts.

#### [`EDMS_CORS_ALLOWED_HOSTS=<comma-separated-list>`](#EDMS_CORS_ALLOWED_HOSTS) {#EDMS_CORS_ALLOWED_HOSTS}

: You need to add your servers to the list of allowed hosts that can
do CORS calls. Set this to your public domain name.

    Can also be set using EDMS_URL (see above).

    Defaults to "<http://localhost:8000>".

#### [`EDMS_TRUSTED_PROXIES=<comma-separated-list>`](#EDMS_TRUSTED_PROXIES) {#EDMS_TRUSTED_PROXIES}

: This may be needed to prevent IP address spoofing if you are using e.g.
fail2ban with log entries for failed authorization attempts. Value should be
IP address(es).

    Defaults to empty string.

#### [`EDMS_FORCE_SCRIPT_NAME=<path>`](#EDMS_FORCE_SCRIPT_NAME) {#EDMS_FORCE_SCRIPT_NAME}

: To host edms under a subpath url like example.com/edms you
set this value to /edms. No trailing slash!

    Defaults to none, which hosts edms at "/".

#### [`EDMS_STATIC_URL=<path>`](#EDMS_STATIC_URL) {#EDMS_STATIC_URL}

: Override the STATIC_URL here. Unless you're hosting Edms off a
specific path like /edms/, you probably don't need to change this.
If you do change it, be sure to include the trailing slash.

    Defaults to "/static/".

    !!! note

        When hosting edms behind a reverse proxy like Traefik or Nginx
        at a subpath e.g. example.com/edmsngx you will also need to set
        `EDMS_FORCE_SCRIPT_NAME` (see above).

#### [`EDMS_AUTO_LOGIN_USERNAME=<username>`](#EDMS_AUTO_LOGIN_USERNAME) {#EDMS_AUTO_LOGIN_USERNAME}

: Specify a username here so that edms will automatically perform
login with the selected user.

    !!! danger

        Do not use this when exposing edms on the internet. There are
        no checks in place that would prevent you from doing this.

    Defaults to none, which disables this feature.

#### [`EDMS_ADMIN_USER=<username>`](#EDMS_ADMIN_USER) {#EDMS_ADMIN_USER}

: If this environment variable is specified, Edms automatically
creates a superuser with the provided username at start. This is
useful in cases where you can not run the
`createsuperuser` command separately, such as Kubernetes
or AWS ECS.

    Requires EDMS_ADMIN_PASSWORD be set.

    !!! note

        This will not change an existing \[super\]user's password, nor will
        it recreate a user that already exists. You can leave this
        throughout the lifecycle of the containers.

#### [`EDMS_ADMIN_MAIL=<email>`](#EDMS_ADMIN_MAIL) {#EDMS_ADMIN_MAIL}

: (Optional) Specify superuser email address. Only used when
EDMS_ADMIN_USER is set.

    Defaults to `root@localhost`.

#### [`EDMS_ADMIN_PASSWORD=<password>`](#EDMS_ADMIN_PASSWORD) {#EDMS_ADMIN_PASSWORD}

: Only used when EDMS_ADMIN_USER is set. This will
be the password of the automatically created superuser.

#### [`EDMS_COOKIE_PREFIX=<str>`](#EDMS_COOKIE_PREFIX) {#EDMS_COOKIE_PREFIX}

: Specify a prefix that is added to the cookies used by edms to
identify the currently logged in user. This is useful for when
you're running two instances of edms on the same host.

    After changing this, you will have to login again.

    Defaults to `""`, which does not alter the cookie names.

#### [`EDMS_ENABLE_HTTP_REMOTE_USER=<bool>`](#EDMS_ENABLE_HTTP_REMOTE_USER) {#EDMS_ENABLE_HTTP_REMOTE_USER}

: Allows authentication via HTTP_REMOTE_USER which is used by some SSO
applications.

    !!! warning

        This will allow authentication by simply adding a
        `Remote-User: <username>` header to a request. Use with care! You
        especially *must* ensure that any such header is not passed from
        external requests to your reverse-proxy to edms (that would
        effectively bypass all authentication).

        If you're exposing edms to the internet directly (i.e.
        without a reverse proxy), do not use this.

        Also see the warning [in the official documentation](https://docs.djangoproject.com/en/4.1/howto/auth-remote-user/#configuration).

    Defaults to "false" which disables this feature.

#### [`EDMS_ENABLE_HTTP_REMOTE_USER_API=<bool>`](#EDMS_ENABLE_HTTP_REMOTE_USER_API) {#EDMS_ENABLE_HTTP_REMOTE_USER_API}

: Allows authentication via HTTP_REMOTE_USER directly against the API

    !!! warning

        See the warning above about securing your installation when using remote user header authentication. This setting is separate from
        `EDMS_ENABLE_HTTP_REMOTE_USER` to avoid introducing a security vulnerability to existing reverse proxy setups. As above,
        ensure that your reverse proxy does not simply pass the `Remote-User` header from the internet to edms.

    Defaults to "false" which disables this feature.

#### [`EDMS_HTTP_REMOTE_USER_HEADER_NAME=<str>`](#EDMS_HTTP_REMOTE_USER_HEADER_NAME) {#EDMS_HTTP_REMOTE_USER_HEADER_NAME}

: If "EDMS_ENABLE_HTTP_REMOTE_USER" or `EDMS_ENABLE_HTTP_REMOTE_USER_API` are enabled, this
property allows to customize the name of the HTTP header from which
the authenticated username is extracted. Values are in terms of
[HttpRequest.META](https://docs.djangoproject.com/en/4.1/ref/request-response/#django.http.HttpRequest.META).
Thus, the configured value must start with `HTTP*`
followed by the normalized actual header name.

    Defaults to "HTTP_REMOTE_USER".

#### [`EDMS_LOGOUT_REDIRECT_URL=<str>`](#EDMS_LOGOUT_REDIRECT_URL) {#EDMS_LOGOUT_REDIRECT_URL}

: URL to redirect the user to after a logout. This can be used
together with EDMS_ENABLE_HTTP_REMOTE_USER and SSO to
redirect the user back to the SSO application's logout page to
complete the logout process.

    Defaults to None, which disables this feature.

#### [`EDMS_USE_X_FORWARD_HOST=<bool>`](#EDMS_USE_X_FORWARD_HOST) {#EDMS_USE_X_FORWARD_HOST}

: Configures the Django setting [USE_X_FORWARDED_HOST](https://docs.djangoproject.com/en/4.2/ref/settings/#use-x-forwarded-host)
which may be needed for hosting behind a proxy.

    Defaults to False

#### [`EDMS_USE_X_FORWARD_PORT=<bool>`](#EDMS_USE_X_FORWARD_PORT) {#EDMS_USE_X_FORWARD_PORT}

: Configures the Django setting [USE_X_FORWARDED_PORT](https://docs.djangoproject.com/en/4.2/ref/settings/#use-x-forwarded-port)
which may be needed for hosting behind a proxy.

    Defaults to False

#### [`EDMS_PROXY_SSL_HEADER=<json-list>`](#EDMS_PROXY_SSL_HEADER) {#EDMS_PROXY_SSL_HEADER}

: Configures the Django setting [SECURE_PROXY_SSL_HEADER](https://docs.djangoproject.com/en/4.2/ref/settings/#secure-proxy-ssl-header)
which may be needed for hosting behind a proxy. The two values in the list will form the tuple of
HTTP header/value expected by Django, eg `'["HTTP_X_FORWARDED_PROTO", "https"]'`.

    Defaults to None

!!! warning

    Settings this value has security implications.  Read the Django documentation
    and be sure you understand its usage before setting it.

#### [`EDMS_EMAIL_CERTIFICATE_LOCATION=<path>`](#EDMS_EMAIL_CERTIFICATE_LOCATION) {#EDMS_EMAIL_CERTIFICATE_LOCATION}

: Configures an additional SSL certificate file containing a [certificate](https://docs.python.org/3/library/ssl.html#certificates)
or certificate chain which should be trusted for validating SSL connections against mail providers.
This is for use with self-signed certificates against local IMAP servers.

    Defaults to None.

!!! warning

    Settings this value has security implications for the security of your email.
    Understand what it does and be sure you need to before setting.

### Authentication & SSO {#authentication}

#### [`EDMS_ACCOUNT_ALLOW_SIGNUPS=<bool>`](#EDMS_ACCOUNT_ALLOW_SIGNUPS) {#EDMS_ACCOUNT_ALLOW_SIGNUPS}

: Allow users to signup for a new EDMS account.

    Defaults to False

#### [`EDMS_ACCOUNT_DEFAULT_GROUPS=<comma-separated-list>`](#EDMS_ACCOUNT_DEFAULT_GROUPS) {#EDMS_ACCOUNT_DEFAULT_GROUPS}

: A list of group names that users will be added to when they sign up for a new account. Groups listed here must already exist.

    Defaults to None

#### [`EDMS_SOCIALACCOUNT_PROVIDERS=<json>`](#EDMS_SOCIALACCOUNT_PROVIDERS) {#EDMS_SOCIALACCOUNT_PROVIDERS}

: This variable is used to setup login and signup via social account providers which are compatible with django-allauth.
See the corresponding [django-allauth documentation](https://docs.allauth.org/en/latest/socialaccount/providers/index.html)
for a list of provider configurations. You will also need to include the relevant Django 'application' inside the
[EDMS_APPS](#EDMS_APPS) setting to activate that specific authentication provider (e.g. `allauth.socialaccount.providers.openid_connect` for the [OIDC Connect provider](https://docs.allauth.org/en/latest/socialaccount/providers/openid_connect.html)).

    Defaults to None, which does not enable any third party authentication systems.

#### [`EDMS_SOCIAL_AUTO_SIGNUP=<bool>`](#EDMS_SOCIAL_AUTO_SIGNUP) {#EDMS_SOCIAL_AUTO_SIGNUP}

: Attempt to signup the user using retrieved email, username etc from the third party authentication
system. See the corresponding
[django-allauth documentation](https://docs.allauth.org/en/latest/socialaccount/configuration.html)

    Defaults to False

#### [`EDMS_SOCIALACCOUNT_ALLOW_SIGNUPS=<bool>`](#EDMS_SOCIALACCOUNT_ALLOW_SIGNUPS) {#EDMS_SOCIALACCOUNT_ALLOW_SIGNUPS}

: Allow users to signup for a new EDMS account using any setup third party authentication systems.

    Defaults to True

#### [`EDMS_SOCIAL_ACCOUNT_SYNC_GROUPS=<bool>`](#EDMS_SOCIAL_ACCOUNT_SYNC_GROUPS) {#EDMS_SOCIAL_ACCOUNT_SYNC_GROUPS}

: Sync groups from the third party authentication system (e.g. OIDC) to EDMS. When enabled, users will be added or removed from groups based on their group membership in the third party authentication system. Groups must already exist in EDMS and have the same name as in the third party authentication system. Groups are updated upon logging in via the third party authentication system, see the corresponding [django-allauth documentation](https://docs.allauth.org/en/dev/socialaccount/signals.html).

: In order to pass groups from the authentication system you will need to update your [EDMS_SOCIALACCOUNT_PROVIDERS](#EDMS_SOCIALACCOUNT_PROVIDERS) setting by adding a top-level "SCOPES" setting which includes "groups", e.g.:

    ```json
    {"openid_connect":{"SCOPE": ["openid","profile","email","groups"]...
    ```

    Defaults to False

#### [`EDMS_SOCIAL_ACCOUNT_DEFAULT_GROUPS=<comma-separated-list>`](#EDMS_SOCIAL_ACCOUNT_DEFAULT_GROUPS) {#EDMS_SOCIAL_ACCOUNT_DEFAULT_GROUPS}

: A list of group names that users who signup via social accounts will be added to upon signup. Groups listed here must already exist.
If both the [EDMS_ACCOUNT_DEFAULT_GROUPS](#EDMS_ACCOUNT_DEFAULT_GROUPS) setting and this setting are used, the user will be added to both sets of groups.

    Defaults to None

#### [`EDMS_ACCOUNT_DEFAULT_HTTP_PROTOCOL=<string>`](#EDMS_ACCOUNT_DEFAULT_HTTP_PROTOCOL) {#EDMS_ACCOUNT_DEFAULT_HTTP_PROTOCOL}

: The protocol used when generating URLs, e.g. login callback URLs. See the corresponding
[django-allauth documentation](https://docs.allauth.org/en/latest/account/configuration.html)

    Defaults to 'https'

#### [`EDMS_ACCOUNT_EMAIL_VERIFICATION=<string>`](#EDMS_ACCOUNT_EMAIL_VERIFICATION) {#EDMS_ACCOUNT_EMAIL_VERIFICATION}

: Determines whether email addresses are verified during signup (as performed by Django allauth). See the relevant
[edms settings](#EDMS_EMAIL_HOST) and [the allauth docs](https://docs.allauth.org/en/latest/account/configuration.html)

    Defaults to 'optional'

!!! note

    If you do not have a working email server set up this will be set to 'none'.

#### [`EDMS_ACCOUNT_EMAIL_UNKNOWN_ACCOUNTS=<bool>`](#EDMS_ACCOUNT_EMAIL_UNKNOWN_ACCOUNTS) {#EDMS_ACCOUNT_EMAIL_UNKNOWN_ACCOUNTS}

: See the relevant [django-allauth documentation](https://docs.allauth.org/en/latest/account/configuration.html)

    Defaults to True (from allauth)

#### [`EDMS_DISABLE_REGULAR_LOGIN=<bool>`](#EDMS_DISABLE_REGULAR_LOGIN) {#EDMS_DISABLE_REGULAR_LOGIN}

: Disables the regular frontend username / password login, i.e. once you have setup SSO. Note that this setting does not disable the Django admin login nor logging in with local credentials via the API. To prevent access to the Django admin, consider blocking `/admin/` in your [web server or reverse proxy configuration](https://github.com/EDMS/wiki/Using-a-Reverse-Proxy-with-EDMS).

    You can optionally also automatically redirect users to the SSO login with [EDMS_REDIRECT_LOGIN_TO_SSO](#EDMS_REDIRECT_LOGIN_TO_SSO)

    Defaults to False

#### [`EDMS_REDIRECT_LOGIN_TO_SSO=<bool>`](#EDMS_REDIRECT_LOGIN_TO_SSO) {#EDMS_REDIRECT_LOGIN_TO_SSO}

: When this setting is enabled users will automatically be redirected (using javascript) to the first SSO provider login. You may still want to disable the frontend login form for clarity.

    Defaults to False

#### [`EDMS_ACCOUNT_SESSION_REMEMBER=<bool>`](#EDMS_ACCOUNT_SESSION_REMEMBER) {#EDMS_ACCOUNT_SESSION_REMEMBER}

: If false, sessions will expire at browser close, if true will use `EDMS_SESSION_COOKIE_AGE` for expiration. See the corresponding
[django-allauth documentation](https://docs.allauth.org/en/latest/account/configuration.html)

    Defaults to True

#### [`EDMS_SESSION_COOKIE_AGE=<int>`](#EDMS_SESSION_COOKIE_AGE) {#EDMS_SESSION_COOKIE_AGE}

: Login session cookie expiration. Applies if `EDMS_ACCOUNT_SESSION_REMEMBER` is enabled. See the corresponding
[django documentation](https://docs.djangoproject.com/en/5.1/ref/settings/#std-setting-SESSION_COOKIE_AGE)

    Defaults to 1209600 (2 weeks)

## OCR settings {#ocr}

Edms uses [OCRmyPDF](https://ocrmypdf.readthedocs.io/en/latest/)
for performing OCR on documents and images. Edms uses sensible
defaults for most settings, but all of them can be configured to your
needs.

#### [`EDMS_OCR_LANGUAGE=<lang>`](#EDMS_OCR_LANGUAGE) {#EDMS_OCR_LANGUAGE}

: Customize the language that edms will attempt to use when
parsing documents.

    It should be a 3-letter code, see the list of [languages Tesseract supports](https://tesseract-ocr.github.io/tessdoc/Data-Files-in-different-versions.html).

    Set this to the language most of your documents are written in.

    This can be a combination of multiple languages such as `deu+eng`,
    in which case Tesseract will use whatever language matches best.
    Keep in mind that Tesseract uses much more CPU time with multiple
    languages enabled.

    If you are including languages that are not installed by default, you will need to also set [`EDMS_OCR_LANGUAGES`](configuration.md#EDMS_OCR_LANGUAGES) for docker deployments or install the tesseract language packages manually for bare metal installations.

    Defaults to "eng".

    !!! note

        If your language contains a '-' such as chi-sim, you must use `chi_sim`.

#### [`EDMS_OCR_MODE=<mode>`](#EDMS_OCR_MODE) {#EDMS_OCR_MODE}

: Tell edms when and how to perform ocr on your documents. Three
modes are available:

    -   `skip`: Edms skips all pages and will perform ocr only on
        pages where no text is present. This is the safest option.

    -   `redo`: Edms will OCR all pages of your documents and
        attempt to replace any existing text layers with new text. This
        will be useful for documents from scanners that already
        performed OCR with insufficient results. It will also perform
        OCR on purely digital documents.

        This option may fail on some documents that have features that
        cannot be removed, such as forms. In this case, the text from
        the document is used instead.

    -   `force`: Edms rasterizes your documents, converting any
        text into images and puts the OCRed text on top. This works for
        all documents, however, the resulting document may be
        significantly larger and text won't appear as sharp when zoomed
        in.

    The default is `skip`, which only performs OCR when necessary and
    always creates archived documents.

    Read more about this in the [OCRmyPDF
    documentation](https://ocrmypdf.readthedocs.io/en/latest/advanced.html#when-ocr-is-skipped).

#### [`EDMS_OCR_SKIP_ARCHIVE_FILE=<mode>`](#EDMS_OCR_SKIP_ARCHIVE_FILE) {#EDMS_OCR_SKIP_ARCHIVE_FILE}

: Specify when you would like edms to skip creating an archived
version of your documents. This is useful if you don't want to have two
almost-identical versions of your documents in the media folder.

    -   `never`: Never skip creating an archived version.
    -   `with_text`: Skip creating an archived version for documents
    that already have embedded text.
    -   `always`: Always skip creating an archived version.

    The default is `never`.

#### [`EDMS_OCR_CLEAN=<mode>`](#EDMS_OCR_CLEAN) {#EDMS_OCR_CLEAN}

: Tells edms to use `unpaper` to clean any input document before
sending it to tesseract. This uses more resources, but generally
results in better OCR results. The following modes are available:

    -   `clean`: Apply unpaper.
    -   `clean-final`: Apply unpaper, and use the cleaned images to
        build the output file instead of the original images.
    -   `none`: Do not apply unpaper.

    Defaults to `clean`.

    !!! note

        `clean-final` is incompatible with ocr mode `redo`. When both
        `clean-final` and the ocr mode `redo` is configured, `clean` is used
        instead.

#### [`EDMS_OCR_DESKEW=<bool>`](#EDMS_OCR_DESKEW) {#EDMS_OCR_DESKEW}

: Tells edms to correct skewing (slight rotation of input images
mainly due to improper scanning)

    Defaults to `true`, which enables this feature.

    !!! note

        Deskewing is incompatible with ocr mode `redo`. Deskewing will get
        disabled automatically if `redo` is used as the ocr mode.

#### [`EDMS_OCR_ROTATE_PAGES=<bool>`](#EDMS_OCR_ROTATE_PAGES) {#EDMS_OCR_ROTATE_PAGES}

: Tells edms to correct page rotation (90°, 180° and 270°
rotation).

    If you notice that edms is not rotating incorrectly rotated
    pages (or vice versa), try adjusting the threshold up or down (see
    below).

    Defaults to `true`, which enables this feature.

#### [`EDMS_OCR_ROTATE_PAGES_THRESHOLD=<num>`](#EDMS_OCR_ROTATE_PAGES_THRESHOLD) {#EDMS_OCR_ROTATE_PAGES_THRESHOLD}

: Adjust the threshold for automatic page rotation by
`EDMS_OCR_ROTATE_PAGES`. This is an arbitrary value reported by
tesseract. "15" is a very conservative value, whereas "2" is a
very aggressive option and will often result in correctly rotated
pages being rotated as well.

    Defaults to "12".

#### [`EDMS_OCR_OUTPUT_TYPE=<type>`](#EDMS_OCR_OUTPUT_TYPE) {#EDMS_OCR_OUTPUT_TYPE}

: Specify the the type of PDF documents that edms should produce.

    -   `pdf`: Modify the PDF document as little as possible.
    -   `pdfa`: Convert PDF documents into PDF/A-2b documents, which is
        a subset of the entire PDF specification and meant for storing
        documents long term.
    -   `pdfa-1`, `pdfa-2`, `pdfa-3` to specify the exact version of
        PDF/A you wish to use.

    If not specified, `pdfa` is used. Remember that edms also keeps
    the original input file as well as the archived version.

#### [`EDMS_OCR_PAGES=<num>`](#EDMS_OCR_PAGES) {#EDMS_OCR_PAGES}

: Tells edms to use only the specified amount of pages for OCR.
Documents with less than the specified amount of pages get OCR'ed
completely.

    Specifying 1 here will only use the first page.

    The value must be greater than or equal to 1 to be used.

    When combined with `EDMS_OCR_MODE=redo` or
    `EDMS_OCR_MODE=force`, edms will not modify any text it
    finds on excluded pages and copy it verbatim.

    Defaults to unset, which disables this feature and always uses all
    pages.

#### [`EDMS_OCR_IMAGE_DPI=<num>`](#EDMS_OCR_IMAGE_DPI) {#EDMS_OCR_IMAGE_DPI}

: Edms will OCR any images you put into the system and convert
them into PDF documents. This is useful if your scanner produces
images. In order to do so, edms needs to know the DPI of the
image. Most images from scanners will have this information embedded
and edms will detect and use that information. In case this
fails, it uses this value as a fallback.

    Set this to the DPI your scanner produces images at.

    Defaults to unset, which will automatically calculate image DPI so
    that the produced PDF documents are A4 sized.

#### [`EDMS_OCR_MAX_IMAGE_PIXELS=<num>`](#EDMS_OCR_MAX_IMAGE_PIXELS) {#EDMS_OCR_MAX_IMAGE_PIXELS}

: Edms will raise a warning when OCRing images which are over
this limit and will not OCR images which are more than twice this
limit. Note this does not prevent the document from being consumed,
but could result in missing text content.

    If unset, will default to the value determined by
    [Pillow](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS).

    Setting this value to 0 will entirely disable the limit.  See the below warning.

    !!! note

        Increasing this limit could cause Edms to consume additional
        resources when consuming a file. Be sure you have sufficient system
        resources.

    !!! warning

        The limit is intended to prevent malicious files from consuming
        system resources and causing crashes and other errors. Only change
        this value if you are certain your documents are not malicious and
        you need the text which was not OCRed

#### [`EDMS_OCR_COLOR_CONVERSION_STRATEGY=<RGB>`](#EDMS_OCR_COLOR_CONVERSION_STRATEGY) {#EDMS_OCR_COLOR_CONVERSION_STRATEGY}

: Controls the Ghostscript color conversion strategy when creating the archive file. This setting
will only be utilized if the output is a version of PDF/A.

    Valid options are CMYK, Gray, LeaveColorUnchanged, RGB or UseDeviceIndependentColor.

    You can find more on the settings [here](https://ghostscript.readthedocs.io/en/latest/VectorDevices.html#color-conversion-and-management) in the Ghostscript documentation.

    !!! warning

        Utilizing some of the options may result in errors when creating archive
        files from PDFs.

#### [`EDMS_OCR_USER_ARGS=<json>`](#EDMS_OCR_USER_ARGS) {#EDMS_OCR_USER_ARGS}

: OCRmyPDF offers many more options. Use this parameter to specify any
additional arguments you wish to pass to OCRmyPDF. Since Edms
uses the API of OCRmyPDF, you have to specify these in a format that
can be passed to the API. See [the API reference of
OCRmyPDF](https://ocrmypdf.readthedocs.io/en/latest/api.html#reference)
for valid parameters. All command line options are supported, but
they use underscores instead of dashes.

    !!! warning

        Edms has been tested to work with the OCR options provided
        above. There are many options that are incompatible with each other,
        so specifying invalid options may prevent edms from consuming
        any documents.  Use with caution!

    Specify arguments as a JSON dictionary. Keep note of lower case
    booleans and double quoted parameter names and strings. Examples:

    ``` json
    {"deskew": true, "optimize": 3, "unpaper_args": "--pre-rotate 90"}
    ```

## Software tweaks {#software_tweaks}

#### [`EDMS_TASK_WORKERS=<num>`](#EDMS_TASK_WORKERS) {#EDMS_TASK_WORKERS}

: Edms does multiple things in the background: Maintain the
search index, maintain the automatic matching algorithm, check
emails, consume documents, etc. This variable specifies how many
things it will do in parallel.

    Defaults to 1

#### [`EDMS_THREADS_PER_WORKER=<num>`](#EDMS_THREADS_PER_WORKER) {#EDMS_THREADS_PER_WORKER}

: Furthermore, edms uses multiple threads when consuming
documents to speed up OCR. This variable specifies how many pages
edms will process in parallel on a single document.

    !!! warning

        Ensure that the product

        `EDMS_TASK_WORKERS * EDMS_THREADS_PER_WORKER`

        does not exceed your CPU core count or else edms will be
        extremely slow. If you want edms to process many documents in
        parallel, choose a high worker count. If you want edms to
        process very large documents faster, use a higher thread per worker
        count.

    The default is a balance between the two, according to your CPU core
    count, with a slight favor towards threads per worker:

    | CPU core count | Workers | Threads |
    | -------------- | ------- | ------- |
    | > 1            | > 1     | > 1     |
    | > 2            | > 2     | > 1     |
    | > 4            | > 2     | > 2     |
    | > 6            | > 2     | > 3     |
    | > 8            | > 2     | > 4     |
    | > 12           | > 3     | > 4     |
    | > 16           | > 4     | > 4     |

    If you only specify EDMS_TASK_WORKERS, edms will adjust
    EDMS_THREADS_PER_WORKER automatically.

#### [`EDMS_WORKER_TIMEOUT=<num>`](#EDMS_WORKER_TIMEOUT) {#EDMS_WORKER_TIMEOUT}

: Machines with few cores or weak ones might not be able to finish OCR
on large documents within the default 1800 seconds. So extending
this timeout may prove to be useful on weak hardware setups.

#### [`EDMS_TIME_ZONE=<timezone>`](#EDMS_TIME_ZONE) {#EDMS_TIME_ZONE}

: Set the time zone here. See more details on
why and how to set it [in the Django project documentation](https://docs.djangoproject.com/en/4.1/ref/settings/#std:setting-TIME_ZONE)
for details on how to set it.

    Defaults to UTC.

#### [`EDMS_ENABLE_NLTK=<bool>`](#EDMS_ENABLE_NLTK) {#EDMS_ENABLE_NLTK}

: Enables or disables the advanced natural language processing
used during automatic classification. If disabled, edms will
still perform some basic text pre-processing before matching.

: See also `EDMS_NLTK_DIR`.

    Defaults to 1.

#### [`EDMS_DATE_PARSER_LANGUAGES=<lang>`](#EDMS_DATE_PARSER_LANGUAGES) {#EDMS_DATE_PARSER_LANGUAGES}

Specifies which language Edms should use when parsing dates from documents.

    This should be a language code supported by the dateparser library,
    for example: "en", or a combination such as "en+de".
    Locales are also supported (e.g., "en-AU").
    Multiple languages can be combined using "+", for example: "en+de" or "en-AU+de".
    For valid values, refer to the list of supported languages and locales in the [dateparser documentation](https://dateparser.readthedocs.io/en/latest/supported_locales.html).

    Set this to match the languages in which most of your documents are written.
    If not set, Edms will attempt to infer the language(s) from the OCR configuration (`EDMS_OCR_LANGUAGE`).

!!! note
This format differs from the `EDMS_OCR_LANGUAGE` setting, which uses ISO 639-2 codes (3 letters, e.g., "eng+deu" for Tesseract OCR).

#### [`EDMS_EMAIL_TASK_CRON=<cron expression>`](#EDMS_EMAIL_TASK_CRON) {#EDMS_EMAIL_TASK_CRON}

: Configures the scheduled email fetching frequency. The value
should be a valid crontab(5) expression describing when to run.

: If set to the string "disable", no emails will be fetched automatically.

    Defaults to `*/10 * * * *` or every ten minutes.

#### [`EDMS_TRAIN_TASK_CRON=<cron expression>`](#EDMS_TRAIN_TASK_CRON) {#EDMS_TRAIN_TASK_CRON}

: Configures the scheduled automatic classifier training frequency. The value
should be a valid crontab(5) expression describing when to run.

: If set to the string "disable", the classifier will not be trained automatically.

    Defaults to `5 */1 * * *` or every hour at 5 minutes past the hour.

#### [`EDMS_INDEX_TASK_CRON=<cron expression>`](#EDMS_INDEX_TASK_CRON) {#EDMS_INDEX_TASK_CRON}

: Configures the scheduled search index update frequency. The value
should be a valid crontab(5) expression describing when to run.

: If set to the string "disable", the search index will not be automatically updated.

    Defaults to `0 0 * * *` or daily at midnight.

#### [`EDMS_SANITY_TASK_CRON=<cron expression>`](#EDMS_SANITY_TASK_CRON) {#EDMS_SANITY_TASK_CRON}

: Configures the scheduled sanity checker frequency.

: If set to the string "disable", the sanity checker will not run automatically.

    Defaults to `30 0 * * sun` or Sunday at 30 minutes past midnight.

#### [`EDMS_ENABLE_COMPRESSION=<bool>`](#EDMS_ENABLE_COMPRESSION) {#EDMS_ENABLE_COMPRESSION}

: Enables compression of the responses from the webserver.

: Defaults to 1, enabling compression.

    !!! note

        If you are using a proxy such as nginx, it is likely more efficient
        to enable compression in your proxy configuration rather than
        the webserver

#### [`EDMS_CONVERT_MEMORY_LIMIT=<num>`](#EDMS_CONVERT_MEMORY_LIMIT) {#EDMS_CONVERT_MEMORY_LIMIT}

: On smaller systems, or even in the case of Very Large Documents, the
consumer may explode, complaining about how it's "unable to extend
pixel cache". In such cases, try setting this to a reasonably low
value, like 32. The default is to use whatever is necessary to do
everything without writing to disk, and units are in megabytes.

    For more information on how to use this value, you should search the
    web for "MAGICK_MEMORY_LIMIT".

    Defaults to 0, which disables the limit.

#### [`EDMS_CONVERT_TMPDIR=<path>`](#EDMS_CONVERT_TMPDIR) {#EDMS_CONVERT_TMPDIR}

: Similar to the memory limit, if you've got a small system and your
OS mounts /tmp as tmpfs, you should set this to a path that's on a
physical disk, like /home/your_user/tmp or something. ImageMagick
will use this as scratch space when crunching through very large
documents.

    For more information on how to use this value, you should search the
    web for "MAGICK_TMPDIR".

    Default is none, which disables the temporary directory.

#### [`EDMS_APPS=<string>`](#EDMS_APPS) {#EDMS_APPS}

: A comma-separated list of Django apps to be included in Django's
[`INSTALLED_APPS`](https://docs.djangoproject.com/en/5.0/ref/applications/). This setting should
be used with caution!

    Defaults to None, which does not add any additional apps.

#### [`EDMS_MAX_IMAGE_PIXELS=<number>`](#EDMS_MAX_IMAGE_PIXELS) {#EDMS_MAX_IMAGE_PIXELS}

: Configures the maximum size of an image PIL will allow to load without warning or error.

: If unset, will default to the value determined by
[Pillow](https://pillow.readthedocs.io/en/stable/reference/Image.html#PIL.Image.MAX_IMAGE_PIXELS).

    Defaults to None, which does change the limit

    !!! warning

        This limit is designed to prevent denial of service from malicious files.
        It should only be raised or disabled in certain circumstances and with great care.

## Document Consumption {#consume_config}

#### [`EDMS_CONSUMER_DISABLE`](#EDMS_CONSUMER_DISABLE) {#EDMS_CONSUMER_DISABLE}

: If set (to anything), this completely disables the directory-based consumer in docker. If you don't plan to consume documents
via the consumption directory, you can disable the consumer to save resources.

#### [`EDMS_CONSUMER_DELETE_DUPLICATES=<bool>`](#EDMS_CONSUMER_DELETE_DUPLICATES) {#EDMS_CONSUMER_DELETE_DUPLICATES}

: When the consumer detects a duplicate document, it will not touch
the original document. This default behavior can be changed here.

    Defaults to false.

#### [`EDMS_CONSUMER_RECURSIVE=<bool>`](#EDMS_CONSUMER_RECURSIVE) {#EDMS_CONSUMER_RECURSIVE}

: Enable recursive watching of the consumption directory. Edms
will then pickup files from files in subdirectories within your
consumption directory as well.

    Defaults to false.

#### [`EDMS_CONSUMER_SUBDIRS_AS_TAGS=<bool>`](#EDMS_CONSUMER_SUBDIRS_AS_TAGS) {#EDMS_CONSUMER_SUBDIRS_AS_TAGS}

: Set the names of subdirectories as tags for consumed files. E.g.
`<CONSUMPTION_DIR>/foo/bar/file.pdf` will add the tags "foo" and
"bar" to the consumed file. Edms will create any tags that
don't exist yet.

    This is useful for sorting documents with certain tags such as `car`
    or `todo` prior to consumption. These folders won't be deleted.

    EDMS_CONSUMER_RECURSIVE must be enabled for this to work.

    Defaults to false.

#### [`EDMS_CONSUMER_IGNORE_PATTERNS=<json>`](#EDMS_CONSUMER_IGNORE_PATTERNS) {#EDMS_CONSUMER_IGNORE_PATTERNS}

: By default, edms ignores certain files and folders in the
consumption directory, such as system files created by the Mac OS
or hidden folders some tools use to store data.

    This can be adjusted by configuring a custom json array with
    patterns to exclude.

    For example, `.DS_STORE/*` will ignore any files found in a folder
    named `.DS_STORE`, including `.DS_STORE/bar.pdf` and `foo/.DS_STORE/bar.pdf`

    A pattern like `._*` will ignore anything starting with `._`, including:
    `._foo.pdf` and `._bar/foo.pdf`

    Defaults to
    `[".DS_Store", ".DS_STORE", "._*", ".stfolder/*", ".stversions/*", ".localized/*", "desktop.ini", "@eaDir/*", "Thumbs.db"]`.

#### [`EDMS_CONSUMER_BARCODE_SCANNER=<string>`](#EDMS_CONSUMER_BARCODE_SCANNER) {#EDMS_CONSUMER_BARCODE_SCANNER}

: Sets the barcode scanner used for barcode functionality.

    Currently, "PYZBAR" (the default) or "ZXING" might be selected.
    If you have problems that your Barcodes/QR-Codes are not detected
    (especially with bad scan quality and/or small codes), try the other one.

#### [`EDMS_PRE_CONSUME_SCRIPT=<filename>`](#EDMS_PRE_CONSUME_SCRIPT) {#EDMS_PRE_CONSUME_SCRIPT}

: After some initial validation, Edms can trigger an arbitrary
script if you like before beginning consumption. This script will be provided
data for it to work with via the environment.

    For more information, take a look at [pre-consumption script](advanced_usage.md#pre-consume-script).

    The default is blank, which means nothing will be executed.

#### [`EDMS_POST_CONSUME_SCRIPT=<filename>`](#EDMS_POST_CONSUME_SCRIPT) {#EDMS_POST_CONSUME_SCRIPT}

: After a document is consumed, Edms can trigger an arbitrary
script if you like. This script will be provided
data for it to work with via the environment.

    For more information, take a look at [Post-consumption script](advanced_usage.md#post-consume-script).

    The default is blank, which means nothing will be executed.

#### [`EDMS_FILENAME_DATE_ORDER=<format>`](#EDMS_FILENAME_DATE_ORDER) {#EDMS_FILENAME_DATE_ORDER}

: Edms will check the document text for document date
information. Use this setting to enable checking the document
filename for date information. The date order can be set to any
option as specified in
<https://dateparser.readthedocs.io/en/latest/settings.html#date-order>.
The filename will be checked first, and if nothing is found, the
document text will be checked as normal.

    A date in a filename must have some separators (`.`, `,`, `-`, `/`, etc) for it to be parsed.

    Defaults to none, which disables this feature.

#### [`EDMS_NUMBER_OF_SUGGESTED_DATES=<num>`](#EDMS_NUMBER_OF_SUGGESTED_DATES) {#EDMS_NUMBER_OF_SUGGESTED_DATES}

: Edms searches an entire document for dates. The first date
found will be used as the initial value for the created date. When
this variable is greater than 0 (or left to its default value),
edms will also suggest other dates found in the document, up to
a maximum of this setting. Note that duplicates will be removed,
which can result in fewer dates displayed in the frontend than this
setting value.

    The task to find all dates can be time-consuming and increases with
    a higher (maximum) number of suggested dates and slower hardware.

    Defaults to 3. Set to 0 to disable this feature.

#### [`EDMS_THUMBNAIL_FONT_NAME=<filename>`](#EDMS_THUMBNAIL_FONT_NAME) {#EDMS_THUMBNAIL_FONT_NAME}

: Edms creates thumbnails for plain text files by rendering the
content of the file on an image and uses a predefined font for that.
This font can be changed here.

    Note that this won't have any effect on already generated
    thumbnails.

    Defaults to
    `/usr/share/fonts/liberation/LiberationSerif-Regular.ttf`.

#### [`EDMS_IGNORE_DATES=<string>`](#EDMS_IGNORE_DATES) {#EDMS_IGNORE_DATES}

: Edms parses a document's creation date from filename and file
content. You may specify a comma separated list of dates that should
be ignored during this process. This is useful for special dates
(like date of birth) that appear in documents regularly but are very
unlikely to be the document's creation date.

    The date is parsed using the order specified in EDMS_DATE_ORDER

    Defaults to an empty string to not ignore any dates.

#### [`EDMS_DATE_ORDER=<format>`](#EDMS_DATE_ORDER) {#EDMS_DATE_ORDER}

: Edms will try to determine the document creation date from its
contents. Specify the date format Edms should expect to see
within your documents.

    This option defaults to DMY which translates to day first, month
    second, and year last order. Characters D, M, or Y can be shuffled
    to meet the required order.

#### [`EDMS_ENABLE_GPG_DECRYPTOR=<bool>`](#EDMS_ENABLE_GPG_DECRYPTOR) {#EDMS_ENABLE_GPG_DECRYPTOR}

: Enable or disable the GPG decryptor for encrypted emails. See [GPG Decryptor](advanced_usage.md#gpg-decryptor) for more information.

    Defaults to false.

### Polling {#polling}

#### [`EDMS_CONSUMER_POLLING=<num>`](#EDMS_CONSUMER_POLLING) {#EDMS_CONSUMER_POLLING}

: If edms won't find documents added to your consume folder, it
might not be able to automatically detect filesystem changes. In
that case, specify a polling interval in seconds here, which will
then cause edms to periodically check your consumption
directory for changes. This will also disable listening for file
system changes with `inotify`.

    Defaults to 0, which disables polling and uses filesystem
    notifications.

#### [`EDMS_CONSUMER_POLLING_RETRY_COUNT=<num>`](#EDMS_CONSUMER_POLLING_RETRY_COUNT) {#EDMS_CONSUMER_POLLING_RETRY_COUNT}

: If consumer polling is enabled, sets the maximum number of times
edms will check for a file to remain unmodified. If a file's
modification time and size are identical for two consecutive checks, it
will be consumed.

    Defaults to 5.

#### [`EDMS_CONSUMER_POLLING_DELAY=<num>`](#EDMS_CONSUMER_POLLING_DELAY) {#EDMS_CONSUMER_POLLING_DELAY}

: If consumer polling is enabled, sets the delay in seconds between
each check (above) edms will do while waiting for a file to
remain unmodified.

    Defaults to 5.

### iNotify {#inotify}

#### [`EDMS_CONSUMER_INOTIFY_DELAY=<num>`](#EDMS_CONSUMER_INOTIFY_DELAY) {#EDMS_CONSUMER_INOTIFY_DELAY}

: Sets the time in seconds the consumer will wait for additional
events from inotify before the consumer will consider a file ready
and begin consumption. Certain scanners or network setups may
generate multiple events for a single file, leading to multiple
consumers working on the same file. Configure this to prevent that.

    Defaults to 0.5 seconds.

## Incoming Mail {#incoming_mail}

### Email OAuth {#email_oauth}

#### [`EDMS_OAUTH_CALLBACK_BASE_URL=<str>`](#EDMS_OAUTH_CALLBACK_BASE_URL) {#EDMS_OAUTH_CALLBACK_BASE_URL}

: The base URL for the OAuth callback. This is used to construct the full URL for the OAuth callback. This should be the URL that the Edms instance is accessible at. If not set, defaults to the `EDMS_URL` setting. At least one of these settings must be set to enable OAuth Email setup.

    Defaults to none (thus will use [EDMS_URL](#EDMS_URL)).

!!! note

    This setting only applies to OAuth Email setup (not to the SSO setup).

#### [`EDMS_GMAIL_OAUTH_CLIENT_ID=<str>`](#EDMS_GMAIL_OAUTH_CLIENT_ID) {#EDMS_GMAIL_OAUTH_CLIENT_ID}

: The OAuth client ID for Gmail. This is required for Gmail OAuth Email setup. See [OAuth Email Setup](usage.md#oauth-email-setup) for more information.

    Defaults to none.

#### [`EDMS_GMAIL_OAUTH_CLIENT_SECRET=<str>`](#EDMS_GMAIL_OAUTH_CLIENT_SECRET) {#EDMS_GMAIL_OAUTH_CLIENT_SECRET}

: The OAuth client secret for Gmail. This is required for Gmail OAuth Email setup. See [OAuth Email Setup](usage.md#oauth-email-setup) for more information.

    Defaults to none.

#### [`EDMS_OUTLOOK_OAUTH_CLIENT_ID=<str>`](#EDMS_OUTLOOK_OAUTH_CLIENT_ID) {#EDMS_OUTLOOK_OAUTH_CLIENT_ID}

: The OAuth client ID for Outlook. This is required for Outlook OAuth Email setup. See [OAuth Email Setup](usage.md#oauth-email-setup) for more information.

    Defaults to none.

#### [`EDMS_OUTLOOK_OAUTH_CLIENT_SECRET=<str>`](#EDMS_OUTLOOK_OAUTH_CLIENT_SECRET) {#EDMS_OUTLOOK_OAUTH_CLIENT_SECRET}

: The OAuth client secret for Outlook. This is required for Outlook OAuth Email setup. See [OAuth Email Setup](usage.md#oauth-email-setup) for more information.

    Defaults to none.

### Encrypted Emails {#encrypted_emails}

#### [`EDMS_EMAIL_GNUPG_HOME=<str>`](#EDMS_EMAIL_GNUPG_HOME) {#EDMS_EMAIL_GNUPG_HOME}

: Optional, sets the `GNUPG_HOME` path to use with GPG decryptor for encrypted emails. See [GPG Decryptor](advanced_usage.md#gpg-decryptor) for more information. If not set, defaults to the default `GNUPG_HOME` path.

    Defaults to <not set>.

## Barcodes {#barcodes}

#### [`EDMS_CONSUMER_ENABLE_BARCODES=<bool>`](#EDMS_CONSUMER_ENABLE_BARCODES) {#EDMS_CONSUMER_ENABLE_BARCODES}

: Enables the scanning and page separation based on detected barcodes.
This allows for scanning and adding multiple documents per uploaded
file, which are separated by one or multiple barcode pages.

    For ease of use, it is suggested to use a standardized separation
    page, e.g. [here](https://www.alliancegroup.co.uk/patch-codes.htm).

    If no barcodes are detected in the uploaded file, no page separation
    will happen.

    The original document will be removed and the separated pages will
    be saved as pdf.

    See additional information in the [advanced usage documentation](advanced_usage.md#barcodes)

    Defaults to false.

#### [`EDMS_CONSUMER_BARCODE_TIFF_SUPPORT=<bool>`](#EDMS_CONSUMER_BARCODE_TIFF_SUPPORT) {#EDMS_CONSUMER_BARCODE_TIFF_SUPPORT}

: Whether TIFF image files should be scanned for barcodes. This will
automatically convert any TIFF image(s) to pdfs for later
processing. This only has an effect, if
EDMS_CONSUMER_ENABLE_BARCODES has been enabled.

    Defaults to false.

#### [`EDMS_CONSUMER_BARCODE_STRING=<string>`](#EDMS_CONSUMER_BARCODE_STRING) {#EDMS_CONSUMER_BARCODE_STRING}

: Defines the string to be detected as a separator barcode. If
edms is used with the PATCH-T separator pages, users shouldn't
change this.

    Defaults to "PATCHT"

#### [`EDMS_CONSUMER_BARCODE_RETAIN_SPLIT_PAGES=<bool>`](#EDMS_CONSUMER_BARCODE_RETAIN_SPLIT_PAGES) {#EDMS_CONSUMER_BARCODE_RETAIN_SPLIT_PAGES}

: If set to true, all pages that are split by a barcode (such as PATCHT) will be kept.

    Defaults to false.

#### [`EDMS_CONSUMER_ENABLE_ASN_BARCODE=<bool>`](#EDMS_CONSUMER_ENABLE_ASN_BARCODE) {#EDMS_CONSUMER_ENABLE_ASN_BARCODE}

: Enables the detection of barcodes in the scanned document and
setting the ASN (archive serial number) if a properly formatted
barcode is detected.

    The barcode must consist of a (configurable) prefix and the ASN
    to be set, for instance `ASN00123`. The content after the prefix
    is cleaned of non-numeric characters.

    This option is compatible with barcode page separation, since
    pages will be split up before reading the ASN.

    If no ASN barcodes are detected in the uploaded file, no ASN will
    be set. If a barcode with an existing ASN is detected, the
    document will not be consumed and an error logged.

    Defaults to false.

#### [`EDMS_CONSUMER_ASN_BARCODE_PREFIX=<string>`](#EDMS_CONSUMER_ASN_BARCODE_PREFIX) {#EDMS_CONSUMER_ASN_BARCODE_PREFIX}

: Defines the prefix that is used to identify a barcode as an ASN
barcode.

    Defaults to "ASN"

#### [`EDMS_CONSUMER_BARCODE_UPSCALE=<float>`](#EDMS_CONSUMER_BARCODE_UPSCALE) {#EDMS_CONSUMER_BARCODE_UPSCALE}

: Defines the upscale factor used in barcode detection.
Improves the detection of small barcodes, i.e. with a value of 1.5 by
upscaling the document before the detection process. Upscaling will
only take place if value is bigger than 1.0. Otherwise upscaling will
not be performed to save resources. Try using in combination with
EDMS_CONSUMER_BARCODE_DPI set to a value higher than default.

    Defaults to 0.0

#### [`EDMS_CONSUMER_BARCODE_DPI=<int>`](#EDMS_CONSUMER_BARCODE_DPI) {#EDMS_CONSUMER_BARCODE_DPI}

: During barcode detection every page from a PDF document needs
to be converted to an image. A dpi value can be specified in the
conversion process. Default is 300. If the detection of small barcodes
fails a bigger dpi value i.e. 600 can fix the issue. Try using in
combination with EDMS_CONSUMER_BARCODE_UPSCALE bigger than 1.0.

    Defaults to "300"

#### [`EDMS_CONSUMER_BARCODE_MAX_PAGES=<int>`](#EDMS_CONSUMER_BARCODE_MAX_PAGES) {#EDMS_CONSUMER_BARCODE_MAX_PAGES}

: Because barcode detection is a computationally-intensive operation, this setting
limits the detection of barcodes to a number of first pages. If your scanner has
a limit for the number of pages that can be scanned it would be sensible to set this
as the limit here.

    Defaults to "0", allowing all pages to be checked for barcodes.

#### [`EDMS_CONSUMER_ENABLE_TAG_BARCODE=<bool>`](#EDMS_CONSUMER_ENABLE_TAG_BARCODE) {#EDMS_CONSUMER_ENABLE_TAG_BARCODE}

: Enables the detection of barcodes in the scanned document and
assigns or creates tags if a properly formatted barcode is detected.

    The barcode must match one of the (configurable) regular expressions.
    If the barcode text contains ',' (comma), it is split into multiple
    barcodes which are individually processed for tagging.

    Matching is case insensitive.

    Defaults to false.

#### [`EDMS_CONSUMER_TAG_BARCODE_MAPPING=<json dict>`](#EDMS_CONSUMER_TAG_BARCODE_MAPPING) {#EDMS_CONSUMER_TAG_BARCODE_MAPPING}

: Defines a dictionary of filter regex and substitute expressions.

    Syntax: `{"<regex>": "<substitute>" [,...]]}`

    A barcode is considered for tagging if the barcode text matches
    at least one of the provided <regex> pattern.

    If a match is found, the <substitute> rule is applied. This allows very
    versatile reformatting and mapping of barcode pattern to tag values.

    If a tag is not found it will be created.

    Defaults to:

    `{"TAG:(.*)": "\\g<1>"}` which defines
    - a regex TAG:(.*) which includes barcodes beginning with TAG:
      followed by any text that gets stored into match group #1 and
    - a substitute `\\g<1>` that replaces the original barcode text
      by the content in match group #1.
    Consequently, the tag is the barcode text without its TAG: prefix.

    More examples:

    `{"ASN12.*": "JOHN", "ASN13.*": "SMITH"}` for example maps
    - ASN12nnnn barcodes to the tag JOHN and
    - ASN13nnnn barcodes to the tag SMITH.

    `{"T-J": "JOHN", "T-S": "SMITH", "T-D": "DOE"}` directly maps
    - T-J barcodes to the tag JOHN,
    - T-S barcodes to the tag SMITH and
    - T-D barcodes to the tag DOE.

    Please refer to the Python regex documentation for more information.

## Audit Trail

#### [`EDMS_AUDIT_LOG_ENABLED=<bool>`](#EDMS_AUDIT_LOG_ENABLED) {#EDMS_AUDIT_LOG_ENABLED}

: Enables the audit trail for documents, document types, correspondents, and tags.

    Defaults to true.

## Collate Double-Sided Documents {#collate}

#### [`EDMS_CONSUMER_ENABLE_COLLATE_DOUBLE_SIDED=<bool>`](#EDMS_CONSUMER_ENABLE_COLLATE_DOUBLE_SIDED) {#EDMS_CONSUMER_ENABLE_COLLATE_DOUBLE_SIDED}

: Enables automatic collation of two single-sided scans into a double-sided
document.

    This is useful if you have an automatic document feeder that only supports
    single-sided scans, but you need to scan a double-sided document. If your
    ADF supports double-sided scans natively, you do not need this feature.

    `EDMS_CONSUMER_RECURSIVE` must be enabled for this to work.

    For more information, read the [corresponding section in the advanced
    documentation](advanced_usage.md#collate).

    Defaults to false.

#### [`EDMS_CONSUMER_COLLATE_DOUBLE_SIDED_SUBDIR_NAME=<str>`](#EDMS_CONSUMER_COLLATE_DOUBLE_SIDED_SUBDIR_NAME) {#EDMS_CONSUMER_COLLATE_DOUBLE_SIDED_SUBDIR_NAME}

: The name of the subdirectory that the collate feature expects documents to
arrive.

    This only has an effect if `EDMS_CONSUMER_ENABLE_COLLATE_DOUBLE_SIDED`
    has been enabled. Note that Edms will not automatically create the
    directory.

    Defaults to "double-sided".

#### [`EDMS_CONSUMER_COLLATE_DOUBLE_SIDED_TIFF_SUPPORT=<bool>`](#EDMS_CONSUMER_COLLATE_DOUBLE_SIDED_TIFF_SUPPORT) {#EDMS_CONSUMER_COLLATE_DOUBLE_SIDED_TIFF_SUPPORT}

: Whether TIFF image files should be supported when collating documents.
This will automatically convert any TIFF image(s) to pdfs for later
processing. This only has an effect if
`EDMS_CONSUMER_ENABLE_COLLATE_DOUBLE_SIDED` has been enabled.

    Defaults to false.

## Trash

#### [`EDMS_EMPTY_TRASH_DELAY=<num>`](#EDMS_EMPTY_TRASH_DELAY) {#EDMS_EMPTY_TRASH_DELAY}

: Sets how long in days documents remain in the 'trash' before they are permanently deleted.

    Defaults to 30 days, minimum of 1 day.

#### [`EDMS_EMPTY_TRASH_TASK_CRON=<cron expression>`](#EDMS_EMPTY_TRASH_TASK_CRON) {#EDMS_EMPTY_TRASH_TASK_CRON}

: Configures the schedule to empty the trash of expired deleted documents.

    Defaults to `0 1 * * *`, once per day.

## Binaries

There are a few external software packages that Edms expects to
find on your system when it starts up. Unless you've done something
creative with their installation, you probably won't need to edit any
of these. However, if you've installed these programs somewhere where
simply typing the name of the program doesn't automatically execute it
(ie. the program isn't in your $PATH), then you'll need to specify
the literal path for that program.

#### [`EDMS_CONVERT_BINARY=<path>`](#EDMS_CONVERT_BINARY) {#EDMS_CONVERT_BINARY}

: Defaults to "convert".

#### [`EDMS_GS_BINARY=<path>`](#EDMS_GS_BINARY) {#EDMS_GS_BINARY}

: Defaults to "gs".

## Docker-specific options {#docker}

These options don't have any effect in `edms.conf`. These options
adjust the behavior of the docker container. Configure these in
`docker-compose.env`.

#### [`EDMS_WEBSERVER_WORKERS=<num>`](#EDMS_WEBSERVER_WORKERS) {#EDMS_WEBSERVER_WORKERS}

: The number of worker processes the webserver should spawn. More
worker processes usually result in the front end to load data much
quicker. However, each worker process also loads the entire
application into memory separately, so increasing this value will
increase RAM usage.

    Defaults to 1.

    !!! note

         This option may also be set with `GRANIAN_WORKERS` and
         this option may be removed in the future

#### [`EDMS_BIND_ADDR=<ip address>`](#EDMS_BIND_ADDR) {#EDMS_BIND_ADDR}

: The IP address the webserver will listen on inside the container.
There are special setups where you may need to configure this value
to restrict the Ip address or interface the webserver listens on.

    Defaults to `::`, meaning all interfaces, including IPv6.

    !!! note

         This option may also be set with `GRANIAN_HOST` and
         this option may be removed in the future

#### [`EDMS_PORT=<port>`](#EDMS_PORT) {#EDMS_PORT}

: The port number the webserver will listen on inside the container.
There are special setups where you may need this to avoid collisions
with other services (like using podman with multiple containers in
one pod).

    Don't change this when using Docker. To change the port the
    webserver is reachable outside of the container, instead refer to
    the "ports" key in `docker-compose.yml`.

    Defaults to 8000.

    !!! note

         This option may also be set with `GRANIAN_PORT` and
         this option may be removed in the future

#### [`USERMAP_UID=<uid>`](#USERMAP_UID) {#USERMAP_UID}

: The ID of the edms user in the container. Set this to your
actual user ID on the host system, which you can get by executing

    ``` shell-session
    id -u
    ```

    Edms will change ownership on its folders to this user, so you
    need to get this right in order to be able to write to the
    consumption directory.

    Defaults to 1000.

#### [`USERMAP_GID=<gid>`](#USERMAP_GID) {#USERMAP_GID}

: The ID of the edms Group in the container. Set this to your
actual group ID on the host system, which you can get by executing

    ``` shell-session
    id -g
    ```

    Edms will change ownership on its folders to this group, so you
    need to get this right in order to be able to write to the
    consumption directory.

    Defaults to 1000.

#### [`EDMS_OCR_LANGUAGES=<list>`](#EDMS_OCR_LANGUAGES) {#EDMS_OCR_LANGUAGES}

: Additional OCR languages to install. By default, edms comes
with English, German, Italian, Spanish and French. If your language
is not in this list, install additional languages with this
configuration option. You will need to [find the right LangCodes](https://tesseract-ocr.github.io/tessdoc/Data-Files-in-different-versions.html)
but note that [tesseract-ocr-\* package names](https://packages.debian.org/bullseye/graphics/)
do not always correspond with the language codes e.g. "chi_tra" should be
specified as "chi-tra".

    ``` bash
    EDMS_OCR_LANGUAGES=tur ces chi-tra
    ```

    Make sure it's a space-separated list when using several values.

    To actually use these languages, also set the default OCR language
    of edms:

    ``` bash
    EDMS_OCR_LANGUAGE=tur
    ```

    Defaults to none, which does not install any additional languages.

    !!! warning

         This option must not be used in rootless containers.

#### [`EDMS_ENABLE_FLOWER=<defined>`](#EDMS_ENABLE_FLOWER) {#EDMS_ENABLE_FLOWER}

: If this environment variable is defined, the Celery monitoring tool
[Flower](https://flower.readthedocs.io/en/latest/index.html) will be
started by the container.

    You can read more about this in the [advanced documentation](advanced_usage.md#celery-monitoring).

#### [`EDMS_SUPERVISORD_WORKING_DIR=<defined>`](#EDMS_SUPERVISORD_WORKING_DIR) {#EDMS_SUPERVISORD_WORKING_DIR}

!!! warning

        This option is deprecated and has no effect.  For read only file system support,
        see [S6_READ_ONLY_ROOT](https://github.com/just-containers/s6-overlay#customizing-s6-overlay-behaviour)
        from s6-overlay.

## Frontend Settings

#### [`EDMS_APP_TITLE=<str>`](#EDMS_APP_TITLE) {#EDMS_APP_TITLE}

: If set, overrides the default name "EDMS"

#### [`EDMS_APP_LOGO=<path>`](#EDMS_APP_LOGO) {#EDMS_APP_LOGO}

: Path to an image file in the /media/logo directory, must include 'logo', e.g. `/logo/Atari_logo.svg`

#### [`EDMS_ENABLE_UPDATE_CHECK=<bool>`](#EDMS_ENABLE_UPDATE_CHECK) {#EDMS_ENABLE_UPDATE_CHECK}

!!! note

    This setting was deprecated in favor of a frontend setting after
    v1.9.2. A one-time migration is performed for users who have this
    setting set. This setting is always ignored if the corresponding
    frontend setting has been set.

## Email sending

Setting an SMTP server for the backend will allow you to use the Email workflow action, send documents from the UI as well as reset your
password. All of these options come from their similarly-named [Django settings](https://docs.djangoproject.com/en/4.2/ref/settings/#email-host)

#### [`EDMS_EMAIL_HOST=<str>`](#EDMS_EMAIL_HOST) {#EDMS_EMAIL_HOST}

: Defaults to 'localhost'.

#### [`EDMS_EMAIL_PORT=<int>`](#EDMS_EMAIL_PORT) {#EDMS_EMAIL_PORT}

: Defaults to port 25.

#### [`EDMS_EMAIL_HOST_USER=<str>`](#EDMS_EMAIL_HOST_USER) {#EDMS_EMAIL_HOST_USER}

: Defaults to ''.

#### [`EDMS_EMAIL_FROM=<str>`](#EDMS_EMAIL_FROM) {#EDMS_EMAIL_FROM}

: Defaults to EDMS_EMAIL_HOST_USER if not set.

#### [`EDMS_EMAIL_HOST_PASSWORD=<str>`](#EDMS_EMAIL_HOST_PASSWORD) {#EDMS_EMAIL_HOST_PASSWORD}

: Defaults to ''.

#### [`EDMS_EMAIL_USE_TLS=<bool>`](#EDMS_EMAIL_USE_TLS) {#EDMS_EMAIL_USE_TLS}

: Defaults to false.

#### [`EDMS_EMAIL_USE_SSL=<bool>`](#EDMS_EMAIL_USE_SSL) {#EDMS_EMAIL_USE_SSL}

: Defaults to false.
