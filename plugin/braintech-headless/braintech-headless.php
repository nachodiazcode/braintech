<?php
/**
 * Plugin Name: BrainTech Headless
 * Description: Contenido del sitio Gatsby: proyectos, cursos, preguntas y consultas. Expone GraphQL y REST.
 * Version: 1.0.0
 * Author: BrainTech
 * Text Domain: braintech
 */

if (!defined('ABSPATH')) {
    exit;
}

const BT_SEED = __DIR__ . '/data/seed.json';

function bt_default_settings() {
    return [
        'email' => 'contacto@braintech.lat',
        'phoneDisplay' => '+56 9 3904 2370',
        'whatsapp' => '56939042370',
        'whatsappCursos' => '56949647862',
        'city' => 'Santiago de Chile',
        'heroEyebrow' => 'Diseño, software y agilidad · Santiago de Chile',
        'heroTitleA' => 'Tu equipo, o tu sitio.',
        'heroTitleB' => 'Hablas con quien',
        'heroAccent' => 'lo hace.',
        'heroLead' => 'Somos una consultora. Sumamos un equipo senior a tu organización, o armamos tu sitio con alcance, plazo y costo por escrito antes de empezar.',
        'gatsbyUrl' => 'http://127.0.0.1:8000',
    ];
}

function bt_settings() {
    $saved = get_option('bt_settings', []);
    if (!is_array($saved)) {
        $saved = [];
    }
    return array_merge(bt_default_settings(), $saved);
}

function bt_register_types() {
    $common = [
        'public' => false,
        'show_ui' => true,
        'show_in_rest' => true,
        'capability_type' => 'post',
        'map_meta_cap' => true,
    ];

    register_post_type('bt_proyecto', array_merge($common, [
        'labels' => [
            'name' => 'Proyectos',
            'singular_name' => 'Proyecto',
            'add_new_item' => 'Añadir proyecto',
            'edit_item' => 'Editar proyecto',
        ],
        'menu_icon' => 'dashicons-portfolio',
        'menu_position' => 21,
        'supports' => ['title', 'excerpt', 'revisions'],
    ]));

    register_post_type('bt_curso', array_merge($common, [
        'labels' => [
            'name' => 'Cursos',
            'singular_name' => 'Curso',
            'add_new_item' => 'Añadir curso',
            'edit_item' => 'Editar curso',
        ],
        'menu_icon' => 'dashicons-welcome-learn-more',
        'menu_position' => 22,
        'supports' => ['title', 'editor', 'excerpt', 'revisions'],
    ]));

    register_post_type('bt_faq', array_merge($common, [
        'labels' => [
            'name' => 'Preguntas',
            'singular_name' => 'Pregunta',
            'add_new_item' => 'Añadir pregunta',
            'edit_item' => 'Editar pregunta',
        ],
        'menu_icon' => 'dashicons-editor-help',
        'menu_position' => 23,
        'supports' => ['title', 'editor', 'revisions'],
    ]));

    register_post_type('bt_consulta', array_merge($common, [
        'labels' => [
            'name' => 'Consultas',
            'singular_name' => 'Consulta',
            'add_new_item' => 'Añadir consulta',
        ],
        'menu_icon' => 'dashicons-email',
        'menu_position' => 24,
        'supports' => ['title', 'editor'],
    ]));
}
add_action('init', 'bt_register_types');

function bt_lines($value) {
    if (is_array($value)) {
        return array_values(array_filter(array_map('strval', $value)));
    }
    $parts = preg_split('/\r\n|\r|\n/', (string) $value);
    return array_values(array_filter(array_map('trim', $parts)));
}

function bt_projects_payload() {
    $posts = get_posts([
        'post_type' => 'bt_proyecto',
        'post_status' => 'publish',
        'posts_per_page' => 50,
        'orderby' => 'menu_order',
        'order' => 'ASC',
    ]);
    $items = [];
    foreach ($posts as $post) {
        $items[] = [
            'slug' => $post->post_name,
            'title' => $post->post_title,
            'client' => (string) get_post_meta($post->ID, 'bt_client', true),
            'category' => (string) get_post_meta($post->ID, 'bt_category', true),
            'summary' => $post->post_excerpt,
            'chips' => bt_lines(get_post_meta($post->ID, 'bt_chips', true)),
            'layout' => (string) (get_post_meta($post->ID, 'bt_layout', true) ?: 'card'),
            'delay' => (string) get_post_meta($post->ID, 'bt_delay', true),
            'home' => get_post_meta($post->ID, 'bt_home', true) === '1',
            'position' => (int) $post->menu_order,
            'visualStyle' => (string) get_post_meta($post->ID, 'bt_visual_style', true),
        ];
    }
    return $items;
}

function bt_courses_payload() {
    $posts = get_posts([
        'post_type' => 'bt_curso',
        'post_status' => 'publish',
        'posts_per_page' => 50,
        'orderby' => 'menu_order',
        'order' => 'ASC',
    ]);
    $items = [];
    foreach ($posts as $post) {
        $items[] = [
            'courseId' => (int) get_post_meta($post->ID, 'bt_course_id', true),
            'title' => $post->post_title,
            'category' => (string) get_post_meta($post->ID, 'bt_category', true),
            'categoryKey' => (string) get_post_meta($post->ID, 'bt_category_key', true),
            'label' => (string) get_post_meta($post->ID, 'bt_label', true),
            'duration' => (string) get_post_meta($post->ID, 'bt_duration', true),
            'hours' => (string) get_post_meta($post->ID, 'bt_hours', true),
            'badge' => (string) get_post_meta($post->ID, 'bt_badge', true),
            'summary' => $post->post_excerpt,
            'description' => wp_strip_all_tags($post->post_content),
            'bullets' => bt_lines(get_post_meta($post->ID, 'bt_bullets', true)),
            'modules' => bt_lines(get_post_meta($post->ID, 'bt_modules', true)),
            'target' => (string) get_post_meta($post->ID, 'bt_target', true),
            'prerequisites' => (string) get_post_meta($post->ID, 'bt_prerequisites', true),
            'whatsappText' => (string) get_post_meta($post->ID, 'bt_whatsapp_text', true),
            'keywords' => (string) get_post_meta($post->ID, 'bt_keywords', true),
            'accent' => (string) get_post_meta($post->ID, 'bt_accent', true),
            'position' => (int) $post->menu_order,
        ];
    }
    return $items;
}

function bt_faqs_payload() {
    $posts = get_posts([
        'post_type' => 'bt_faq',
        'post_status' => 'publish',
        'posts_per_page' => 50,
        'orderby' => 'menu_order',
        'order' => 'ASC',
    ]);
    $items = [];
    foreach ($posts as $post) {
        $items[] = [
            'question' => $post->post_title,
            'answer' => wp_strip_all_tags($post->post_content),
            'grupo' => (string) (get_post_meta($post->ID, 'bt_grupo', true) ?: 'contacto'),
            'position' => (int) $post->menu_order,
        ];
    }
    return $items;
}

function bt_content_payload() {
    return [
        'settings' => bt_settings(),
        'projects' => bt_projects_payload(),
        'courses' => bt_courses_payload(),
        'faqs' => bt_faqs_payload(),
    ];
}

function bt_find($type, $slug) {
    $found = get_posts([
        'post_type' => $type,
        'name' => $slug,
        'post_status' => 'any',
        'posts_per_page' => 1,
        'fields' => 'ids',
    ]);
    return $found ? (int) $found[0] : 0;
}

function bt_seed() {
    if (!file_exists(BT_SEED)) {
        return;
    }
    $data = json_decode(file_get_contents(BT_SEED), true);
    if (!is_array($data)) {
        return;
    }
    if (!empty($data['settings']) && is_array($data['settings'])) {
        update_option('bt_settings', array_merge(bt_default_settings(), $data['settings']));
    }
    foreach ($data['projects'] as $project) {
        if (bt_find('bt_proyecto', $project['slug'])) {
            continue;
        }
        $id = wp_insert_post(wp_slash([
            'post_type' => 'bt_proyecto',
            'post_status' => 'publish',
            'post_title' => $project['title'],
            'post_name' => $project['slug'],
            'post_excerpt' => $project['summary'],
            'menu_order' => (int) $project['position'],
        ]));
        if (!$id || is_wp_error($id)) {
            continue;
        }
        update_post_meta($id, 'bt_client', $project['client']);
        update_post_meta($id, 'bt_category', $project['category']);
        update_post_meta($id, 'bt_chips', $project['chips']);
        update_post_meta($id, 'bt_layout', $project['layout']);
        update_post_meta($id, 'bt_delay', $project['delay']);
        update_post_meta($id, 'bt_home', !empty($project['home']) ? '1' : '0');
        update_post_meta($id, 'bt_visual_style', $project['visualStyle']);
    }
    foreach ($data['courses'] as $course) {
        $slug = sanitize_title($course['title']);
        if (bt_find('bt_curso', $slug)) {
            continue;
        }
        $id = wp_insert_post(wp_slash([
            'post_type' => 'bt_curso',
            'post_status' => 'publish',
            'post_title' => $course['title'],
            'post_name' => $slug,
            'post_excerpt' => $course['summary'],
            'post_content' => $course['description'],
            'menu_order' => (int) $course['position'],
        ]));
        if (!$id || is_wp_error($id)) {
            continue;
        }
        $map = [
            'bt_course_id' => $course['courseId'],
            'bt_category' => $course['category'],
            'bt_category_key' => $course['categoryKey'],
            'bt_label' => $course['label'],
            'bt_duration' => $course['duration'],
            'bt_hours' => $course['hours'],
            'bt_badge' => $course['badge'],
            'bt_bullets' => $course['bullets'],
            'bt_modules' => $course['modules'],
            'bt_target' => $course['target'],
            'bt_prerequisites' => $course['prerequisites'],
            'bt_whatsapp_text' => $course['whatsappText'],
            'bt_keywords' => $course['keywords'],
            'bt_accent' => $course['accent'],
        ];
        foreach ($map as $key => $value) {
            update_post_meta($id, $key, $value);
        }
    }
    foreach ($data['faqs'] as $faq) {
        $slug = sanitize_title($faq['grupo'] . '-' . $faq['question']);
        if (bt_find('bt_faq', $slug)) {
            continue;
        }
        $id = wp_insert_post(wp_slash([
            'post_type' => 'bt_faq',
            'post_status' => 'publish',
            'post_title' => $faq['question'],
            'post_name' => $slug,
            'post_content' => $faq['answer'],
            'menu_order' => (int) $faq['position'],
        ]));
        if ($id && !is_wp_error($id)) {
            update_post_meta($id, 'bt_grupo', $faq['grupo']);
        }
    }
}

function bt_maybe_seed() {
    $counts = wp_count_posts('bt_proyecto');
    $published = isset($counts->publish) ? (int) $counts->publish : 0;
    if ($published > 0) {
        return;
    }
    bt_seed();
}

register_activation_hook(__FILE__, function () {
    bt_register_types();
    bt_maybe_seed();
    flush_rewrite_rules();
});

add_action('admin_init', function () {
    if (get_option('bt_seed_checked')) {
        return;
    }
    bt_maybe_seed();
    update_option('bt_seed_checked', 1, false);
});

function bt_graphql() {
    $string = ['type' => 'String'];
    register_graphql_object_type('BtSettings', [
        'description' => 'Datos de contacto y portada',
        'fields' => [
            'email' => $string,
            'phoneDisplay' => $string,
            'whatsapp' => $string,
            'whatsappCursos' => $string,
            'city' => $string,
            'heroEyebrow' => $string,
            'heroTitleA' => $string,
            'heroTitleB' => $string,
            'heroAccent' => $string,
            'heroLead' => $string,
            'gatsbyUrl' => $string,
        ],
    ]);
    register_graphql_object_type('BtProject', [
        'description' => 'Caso de un proyecto',
        'fields' => [
            'slug' => $string,
            'title' => $string,
            'client' => $string,
            'category' => $string,
            'summary' => $string,
            'chips' => ['type' => ['list_of' => 'String']],
            'layout' => $string,
            'delay' => $string,
            'home' => ['type' => 'Boolean'],
            'position' => ['type' => 'Int'],
            'visualStyle' => $string,
        ],
    ]);
    register_graphql_object_type('BtCourse', [
        'description' => 'Curso del catálogo',
        'fields' => [
            'courseId' => ['type' => 'Int'],
            'title' => $string,
            'category' => $string,
            'categoryKey' => $string,
            'label' => $string,
            'duration' => $string,
            'hours' => $string,
            'badge' => $string,
            'summary' => $string,
            'description' => $string,
            'bullets' => ['type' => ['list_of' => 'String']],
            'modules' => ['type' => ['list_of' => 'String']],
            'target' => $string,
            'prerequisites' => $string,
            'whatsappText' => $string,
            'keywords' => $string,
            'accent' => $string,
            'position' => ['type' => 'Int'],
        ],
    ]);
    register_graphql_object_type('BtFaq', [
        'description' => 'Pregunta frecuente',
        'fields' => [
            'question' => $string,
            'answer' => $string,
            'grupo' => $string,
            'position' => ['type' => 'Int'],
        ],
    ]);
    register_graphql_object_type('BtContent', [
        'description' => 'Contenido que consume Gatsby',
        'fields' => [
            'settings' => ['type' => 'BtSettings'],
            'projects' => ['type' => ['list_of' => 'BtProject']],
            'courses' => ['type' => ['list_of' => 'BtCourse']],
            'faqs' => ['type' => ['list_of' => 'BtFaq']],
        ],
    ]);
    register_graphql_field('RootQuery', 'braintechContent', [
        'type' => 'BtContent',
        'description' => 'Proyectos, cursos, preguntas y ajustes del sitio.',
        'resolve' => 'bt_content_payload',
    ]);
}
add_action('graphql_register_types', 'bt_graphql');

function bt_rest_content() {
    return bt_content_payload();
}

function bt_rest_contacto(WP_REST_Request $request) {
    $ip = isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'local';
    $rate_key = 'bt_rate_' . md5($ip);
    $count = (int) get_transient($rate_key);
    if ($count > 12) {
        return new WP_Error('bt_rate', 'Recibimos varios mensajes seguidos. Escríbenos por WhatsApp.', ['status' => 429]);
    }
    set_transient($rate_key, $count + 1, HOUR_IN_SECONDS);

    $params = $request->get_json_params();
    if (!is_array($params)) {
        $params = $request->get_params();
    }
    $name = sanitize_text_field($params['name'] ?? '');
    $email = sanitize_email($params['email'] ?? '');
    $message = sanitize_textarea_field($params['message'] ?? '');
    $company = sanitize_text_field($params['company'] ?? '');
    $source = sanitize_key($params['source'] ?? 'contacto');
    $topics = [];
    if (!empty($params['topic']) && is_array($params['topic'])) {
        foreach ($params['topic'] as $topic) {
            $topics[] = sanitize_text_field($topic);
        }
    }
    if ($name === '' || !is_email($email) || strlen($message) < 4) {
        return new WP_Error('bt_invalid', 'Revisa nombre, correo y mensaje.', ['status' => 400]);
    }

    $body = $message;
    if ($company !== '') {
        $body = "Empresa: {$company}\n" . $body;
    }
    if ($topics) {
        $body = 'Interés: ' . implode(', ', $topics) . "\n\n" . $body;
    }
    $id = wp_insert_post(wp_slash([
        'post_type' => 'bt_consulta',
        'post_status' => 'publish',
        'post_title' => $name . ' · ' . $source,
        'post_content' => $body,
    ]));
    if (!$id || is_wp_error($id)) {
        return new WP_Error('bt_save', 'No pudimos guardar el mensaje.', ['status' => 500]);
    }
    update_post_meta($id, 'bt_email', $email);
    update_post_meta($id, 'bt_company', $company);
    update_post_meta($id, 'bt_source', $source);

    $settings = bt_settings();
    wp_mail(
        $settings['email'],
        'Nueva consulta BrainTech: ' . $name,
        $body . "\n\nCorreo: {$email}",
        ['Reply-To: ' . $name . ' <' . $email . '>']
    );

    $thanks = $source === 'cursos'
        ? 'Recibimos tu solicitud. Te escribiremos con fechas y valor.'
        : 'Gracias. Recibimos tu mensaje y te escribiremos dentro del próximo día hábil.';
    return ['success' => true, 'message' => $thanks];
}

add_action('rest_api_init', function () {
    register_rest_route('braintech/v1', '/content', [
        'methods' => 'GET',
        'permission_callback' => '__return_true',
        'callback' => 'bt_rest_content',
    ]);
    register_rest_route('braintech/v1', '/contacto', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => 'bt_rest_contacto',
    ]);
});

function bt_render_fields($post, $fields) {
    wp_nonce_field('bt_save_' . $post->post_type, 'bt_nonce');
    echo '<table class="form-table"><tbody>';
    foreach ($fields as $key => $field) {
        if ($key === 'position') {
            $value = (string) $post->menu_order;
        } else {
            $value = get_post_meta($post->ID, 'bt_' . $key, true);
        }
        echo '<tr><th scope="row"><label for="bt_' . esc_attr($key) . '">' . esc_html($field['label']) . '</label></th><td>';
        if ($field['type'] === 'textarea') {
            $text = is_array($value) ? implode("\n", $value) : (string) $value;
            echo '<textarea class="large-text" rows="6" id="bt_' . esc_attr($key) . '" name="bt_' . esc_attr($key) . '">' . esc_textarea($text) . '</textarea>';
        } elseif ($field['type'] === 'checkbox') {
            echo '<label><input type="checkbox" name="bt_' . esc_attr($key) . '" value="1" ' . checked($value, '1', false) . '> Mostrar en la portada</label>';
        } elseif ($field['type'] === 'select') {
            echo '<select id="bt_' . esc_attr($key) . '" name="bt_' . esc_attr($key) . '">';
            foreach ($field['options'] as $option => $label) {
                echo '<option value="' . esc_attr($option) . '" ' . selected((string) $value, (string) $option, false) . '>' . esc_html($label) . '</option>';
            }
            echo '</select>';
        } else {
            $shown = is_array($value) ? '' : (string) $value;
            echo '<input class="regular-text" type="' . esc_attr($field['type']) . '" id="bt_' . esc_attr($key) . '" name="bt_' . esc_attr($key) . '" value="' . esc_attr($shown) . '">';
        }
        if (!empty($field['help'])) {
            echo '<p class="description">' . esc_html($field['help']) . '</p>';
        }
        echo '</td></tr>';
    }
    echo '</tbody></table>';
}

function bt_save_fields($post_id, $post, $multiline) {
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    if (!isset($_POST['bt_nonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['bt_nonce'])), 'bt_save_' . $post->post_type)) {
        return;
    }
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    foreach ($multiline as $key) {
        $raw = isset($_POST['bt_' . $key]) ? wp_unslash($_POST['bt_' . $key]) : '';
        update_post_meta($post_id, 'bt_' . $key, bt_lines($raw));
    }
    foreach ($_POST as $key => $value) {
        if (strpos($key, 'bt_') !== 0 || in_array(substr($key, 3), $multiline, true) || $key === 'bt_nonce') {
            continue;
        }
        $name = substr($key, 3);
        if ($name === 'position') {
            global $wpdb;
            $wpdb->update($wpdb->posts, ['menu_order' => (int) $value], ['ID' => $post_id]);
            continue;
        }
        if ($name === 'home') {
            continue;
        }
        update_post_meta($post_id, 'bt_' . $name, sanitize_text_field(wp_unslash($value)));
    }
}

add_action('add_meta_boxes', function () {
    add_meta_box('bt_proyecto_box', 'Ficha del proyecto', function ($post) {
        echo '<p>El resumen que se ve en el sitio es el extracto.</p>';
        bt_render_fields($post, [
            'client' => ['label' => 'Cliente', 'type' => 'text'],
            'category' => ['label' => 'Tipo de trabajo', 'type' => 'text'],
            'chips' => ['label' => 'Tecnologías', 'type' => 'textarea', 'help' => 'Una por línea.'],
            'layout' => ['label' => 'Tarjeta', 'type' => 'select', 'options' => ['big' => 'Grande', 'card' => 'Normal']],
            'delay' => ['label' => 'Retraso', 'type' => 'text', 'help' => 'Por ejemplo .1s'],
            'home' => ['label' => 'Portada', 'type' => 'checkbox'],
            'position' => ['label' => 'Orden', 'type' => 'number'],
            'visual_style' => ['label' => 'Estilo del dibujo', 'type' => 'text', 'help' => 'CSS opcional, por ejemplo aspect-ratio:16/7'],
        ]);
    }, 'bt_proyecto', 'normal', 'high');

    add_meta_box('bt_curso_box', 'Ficha del curso', function ($post) {
        echo '<p>El texto corto de la tarjeta es el extracto. La descripción larga es el contenido.</p>';
        bt_render_fields($post, [
            'course_id' => ['label' => 'Número', 'type' => 'number'],
            'category' => ['label' => 'Categoría', 'type' => 'text'],
            'category_key' => ['label' => 'Clave de filtro', 'type' => 'select', 'options' => [
                'agilidad' => 'Agilidad',
                'producto' => 'Producto',
                'software' => 'Ingeniería',
                'devops' => 'DevOps y cloud',
                'ia' => 'IA',
            ]],
            'label' => ['label' => 'Etiqueta de la tarjeta', 'type' => 'text'],
            'duration' => ['label' => 'Duración completa', 'type' => 'text'],
            'hours' => ['label' => 'Horas cortas', 'type' => 'text'],
            'badge' => ['label' => 'Sello', 'type' => 'text'],
            'bullets' => ['label' => 'Viñetas de la tarjeta', 'type' => 'textarea', 'help' => 'Una por línea.'],
            'modules' => ['label' => 'Módulos', 'type' => 'textarea', 'help' => 'Uno por línea.'],
            'target' => ['label' => 'Para quién', 'type' => 'textarea'],
            'prerequisites' => ['label' => 'Requisitos', 'type' => 'textarea'],
            'whatsapp_text' => ['label' => 'Mensaje de WhatsApp', 'type' => 'text'],
            'keywords' => ['label' => 'Palabras de búsqueda', 'type' => 'text'],
            'accent' => ['label' => 'Acento', 'type' => 'text'],
            'position' => ['label' => 'Orden', 'type' => 'number'],
        ]);
    }, 'bt_curso', 'normal', 'high');

    add_meta_box('bt_faq_box', 'Dónde aparece', function ($post) {
        bt_render_fields($post, [
            'grupo' => ['label' => 'Página', 'type' => 'select', 'options' => ['contacto' => 'Contacto', 'cursos' => 'Cursos']],
            'position' => ['label' => 'Orden', 'type' => 'number'],
        ]);
    }, 'bt_faq', 'side');
});

add_action('save_post_bt_proyecto', function ($post_id, $post) {
    bt_save_fields($post_id, $post, ['chips']);
    if (isset($_POST['bt_nonce']) && wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['bt_nonce'])), 'bt_save_bt_proyecto')) {
        update_post_meta($post_id, 'bt_home', isset($_POST['bt_home']) ? '1' : '0');
    }
}, 10, 2);

add_action('save_post_bt_curso', function ($post_id, $post) {
    bt_save_fields($post_id, $post, ['bullets', 'modules']);
}, 10, 2);

add_action('save_post_bt_faq', function ($post_id, $post) {
    bt_save_fields($post_id, $post, []);
}, 10, 2);

add_filter('manage_bt_consulta_posts_columns', function ($columns) {
    $columns['bt_email'] = 'Correo';
    $columns['bt_source'] = 'Origen';
    return $columns;
});
add_action('manage_bt_consulta_posts_custom_column', function ($column, $post_id) {
    if ($column === 'bt_email') {
        echo esc_html((string) get_post_meta($post_id, 'bt_email', true));
    }
    if ($column === 'bt_source') {
        echo esc_html((string) get_post_meta($post_id, 'bt_source', true));
    }
}, 10, 2);

add_action('admin_menu', function () {
    add_menu_page('BrainTech', 'BrainTech', 'manage_options', 'braintech', 'bt_settings_page', 'dashicons-admin-site-alt3', 3);
});

function bt_settings_page() {
    if (!current_user_can('manage_options')) {
        return;
    }
    if (isset($_POST['bt_settings_save']) && check_admin_referer('bt_settings')) {
        $clean = bt_default_settings();
        foreach ($clean as $key => $default) {
            $clean[$key] = isset($_POST[$key]) ? sanitize_text_field(wp_unslash($_POST[$key])) : $default;
        }
        $clean['heroLead'] = isset($_POST['heroLead']) ? sanitize_textarea_field(wp_unslash($_POST['heroLead'])) : '';
        update_option('bt_settings', $clean);
        echo '<div class="updated"><p>Ajustes guardados. Vuelve a construir el sitio Gatsby para publicarlos.</p></div>';
    }
    $settings = bt_settings();
    $fields = [
        'email' => 'Correo',
        'phoneDisplay' => 'Teléfono visible',
        'whatsapp' => 'WhatsApp del sitio (solo números)',
        'whatsappCursos' => 'WhatsApp de cursos (solo números)',
        'city' => 'Ciudad',
        'heroEyebrow' => 'Antetítulo de la portada',
        'heroTitleA' => 'Título, primera línea',
        'heroTitleB' => 'Título, segunda línea',
        'heroAccent' => 'Palabra en degradado',
        'gatsbyUrl' => 'URL del sitio Gatsby',
    ];
    echo '<div class="wrap"><h1>BrainTech</h1>';
    echo '<p>WordPress guarda el contenido. El sitio que ve la gente es Gatsby y se reconstruye con estos datos.</p>';
    echo '<form method="post">';
    wp_nonce_field('bt_settings');
    echo '<table class="form-table"><tbody>';
    foreach ($fields as $key => $label) {
        echo '<tr><th scope="row"><label for="' . esc_attr($key) . '">' . esc_html($label) . '</label></th><td>';
        echo '<input class="regular-text" type="text" id="' . esc_attr($key) . '" name="' . esc_attr($key) . '" value="' . esc_attr($settings[$key]) . '">';
        echo '</td></tr>';
    }
    echo '<tr><th scope="row"><label for="heroLead">Bajada de la portada</label></th><td>';
    echo '<textarea class="large-text" rows="4" id="heroLead" name="heroLead">' . esc_textarea($settings['heroLead']) . '</textarea>';
    echo '</td></tr></tbody></table>';
    echo '<p><button class="button button-primary" name="bt_settings_save" value="1">Guardar</button></p>';
    echo '</form></div>';
}

add_action('template_redirect', function () {
    if (is_admin()) {
        return;
    }
    if (defined('REST_REQUEST') && REST_REQUEST) {
        return;
    }
    if (function_exists('is_graphql_http_request') && is_graphql_http_request()) {
        return;
    }
    $settings = bt_settings();
    $site = esc_url($settings['gatsbyUrl']);
    $admin = esc_url(admin_url());
    status_header(200);
    nocache_headers();
    ?>
    <!doctype html>
    <html lang="es-CL">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>BrainTech · contenido</title>
      <style>
        body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #09070f; color: #f5f2fa; font: 18px/1.5 Outfit, system-ui, sans-serif; }
        main { width: min(560px, calc(100% - 40px)); }
        a { color: #ff6b35; }
        p { color: #a9a1b8; }
      </style>
    </head>
    <body>
      <main>
        <h1>Este WordPress no es el sitio público.</h1>
        <p>Aquí se editan proyectos, cursos, preguntas y los datos de contacto. Gatsby los publica.</p>
        <p><a href="<?php echo $site; ?>">Abrir el sitio</a> · <a href="<?php echo $admin; ?>">Entrar a wp-admin</a></p>
      </main>
    </body>
    </html>
    <?php
    exit;
});
